# GitHub Actions cookbook

Sergeant ships composable GitHub Actions from this repository. These examples were in the README until v0.18.1.

These examples use the `v0.27.2` release ref for Sergeant's actions. Replace it with the commit SHA behind that tag if your organization requires SHA pins. The root `Braden1996/sergeant-releases@v0.27.2` setup action is still available for existing workflows.

## Use a [CI profile](ci-profiles.md)

If mise already installed the pinned binary, set `use-path: true` on `actions/setup`.
The action checks the version on PATH. Set `profile` on `actions/ci` to run the named
profile after the frozen install. The profile controls the check, test and build steps.
For an affected profile, fetch the base revision and pass `since` as well.

```yaml
- uses: Braden1996/sergeant-releases/actions/setup@v0.27.2
- uses: Braden1996/sergeant-releases/actions/ci@v0.27.2
  with:
    profile: full
```

## `.github/workflows/ci.yml`

Set the toolchain on PATH before running the gate. This example installs Bun from the workspace version in `package.json`. Add the Luau action before `ci` if your workspace uses Luau tools. For a Rust-only repo, use a runner with your pinned Rust toolchain and omit the Bun step.

```yaml
name: CI
on: [push, pull_request]
permissions:
  contents: read
jobs:
  gate:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
        with:
          persist-credentials: false
      - uses: oven-sh/setup-bun@3d267786b128fe76c2f16a390aa2448b815359f3 # v2.1.2
        with:
          bun-version-file: package.json
      - uses: Braden1996/sergeant-releases/actions/setup@v0.27.2
      - uses: Braden1996/sergeant-releases/actions/ci@v0.27.2
```

All four gates are enabled by default. Set `install`, `check`, `test`, or `build` to `false` to skip that command. Use `working-directory` for a nested workspace and `extra-args: --jobs 4` to pass global CLI arguments. For a separate sealed Linux job, enable `seal-sysctl: true` and `github-cache: true` on `setup` to use the Actions cache. Run tests and builds in that job with `--sealed` so Sergeant can write their results.

## `.github/workflows/pages.yml`

Set your repository's Pages source to **GitHub Actions**. The example assumes a Bun-managed docs workspace. If your site uses `starlight-luau`, add `actions/setup-luau@v0.27.2` from this repository before the build, with `woof: false` and `luau-ast: true`.

```yaml
name: Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: github-pages
  cancel-in-progress: false
jobs:
  docs:
    runs-on: ubuntu-24.04
    environment:
      name: github-pages
      url: ${{ steps.pages.outputs.page-url }}
    steps:
      - uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
        with:
          persist-credentials: false
      - uses: actions/setup-node@6044e13b5dc448c55e2357c09f80417699197238 # v6.2.0
        with:
          node-version: '24'
      - uses: oven-sh/setup-bun@3d267786b128fe76c2f16a390aa2448b815359f3 # v2.1.2
        with:
          bun-version-file: package.json
      - uses: actions/configure-pages@983d7736d9b0ae728b81ab479565c72886d7745b # v5.0.0
      - uses: Braden1996/sergeant-releases/actions/setup@v0.27.2
      - run: sgt --no-daemon install --frozen
      - id: pages
        uses: Braden1996/sergeant-releases/actions/deploy-astro-pages@v0.27.2
        with:
          unit: runtimes/docs
          deploy: true
```

The action uses the build output Sergeant reports (with the scoped manifest above, `.sergeant/out/example/docs/`). Override `output-path` if you deploy a custom build directory instead. Omit `deploy` to upload for a separate deployment job.

## `.github/workflows/release.yml`

Use a `v1.2.3` tag that matches the manifest version `1.2.3`. In `CHANGELOG.md`, add a heading such as `## [1.2.3] - YYYY-MM-DD` and the release notes below it. For npm, configure trusted publishing for this workflow filename in npm and set the package's `repository.url` to this GitHub repository. Use a public package and public repository for provenance. [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)

```yaml
name: Release
on:
  push:
    tags: ['v*']
permissions:
  contents: write
  id-token: write
jobs:
  npm:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
        with:
          persist-credentials: false
      - uses: actions/setup-node@6044e13b5dc448c55e2357c09f80417699197238 # v6.2.0
        with:
          node-version: '24'
          registry-url: https://registry.npmjs.org
          package-manager-cache: false
      - uses: oven-sh/setup-bun@3d267786b128fe76c2f16a390aa2448b815359f3 # v2.1.2
        with:
          bun-version: '1.4.4'
      - run: bun install --frozen-lockfile
      - run: bun run build
      - uses: Braden1996/sergeant-releases/actions/release-npm@v0.27.2
```

Keep the build step for a package whose tarball includes compiled sources. The action installs the packed tarball in a temporary directory and imports it with Node. Set `smoke-import` if consumers use an export subpath. Set `publish: false` for a GitHub-only release.

For a Woof package, use `contents: write` and substitute the following steps after checkout. The runner needs Python 3.11 or newer to read TOML. Set `working-directory` for a member package and adjust `changelog` relative to that directory. Set `archive-path` if `woof pack` puts the archive outside the package root or `dist/`.

```yaml
- uses: Braden1996/sergeant-releases/actions/setup-luau@v0.27.2
- uses: Braden1996/sergeant-releases/actions/release-woof@v0.27.2
```

Generate any extra Lua 5.1 bundle before the release action and pass its path in `extra-artifacts`, one file per line. Both release helpers create the GitHub release for the tag, so choose one helper per tag.

## `.github/workflows/pr-title.yml`

This job reads PR metadata, so it works for forked PRs without checking out their code. Use a comma-separated scope list, or omit it to allow any scope. `deps` and `deps-dev` are accepted with conventional prefixes, and plain Dependabot `Bump …` or `Update …` titles also pass.

```yaml
name: PR title
on:
  pull_request_target:
    types: [opened, edited, reopened, synchronize]
permissions:
  contents: read
jobs:
  title:
    runs-on: ubuntu-24.04
    steps:
      - uses: Braden1996/sergeant-releases/actions/pr-title@v0.27.2
        with:
          scopes: api, docs, web
```

