// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.
window.BENCHMARKS = {
 "rivalNames": {
  "turbo": "Turborepo",
  "nx": "Nx",
  "moon": "Moon",
  "bazel": "Bazel"
 },
 "linux": {
  "date": "2026-12-21",
  "commit": "e7dde9b",
  "machine": "Apple Silicon, 10 vCPUs, Linux VM in OrbStack",
  "cores": 10,
  "checker": "tsrs 7.1.0-beta.tsrs1",
  "bun": "1.4.4",
  "rounds": 6,
  "versions": {
   "bazel": "9.3.2",
   "moon": "2.6.5",
   "nx": "24.0.6",
   "turbo": "2.11.11"
  },
  "sizes": [
   {
    "files": 1005,
    "units": 25,
    "tests": 200,
    "rows": [
     {
      "id": "check-cold",
      "label": "Check, cold",
      "sergeant": {
       "median": 0.047530102,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.042137613000000004,
       "ratio": 0.8617899729240001,
       "work": null
      },
      "compiler": {
       "median": 0.08174401049999999,
       "ratio": 1.7215373506337008,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.191666798,
        "ratio": 4.043867297069411,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.712653126,
        "ratio": 15.24206786145807,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.4288800645,
        "ratio": 9.08013573509591,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 1.7421490419999999,
        "ratio": 39.09505539783548,
        "work": {
         "reused": 0,
         "ran": 25
        }
       }
      }
     },
     {
      "id": "types-cold",
      "label": "Types alone, cold",
      "sergeant": {
       "median": 0.042189363,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.0317070265,
       "ratio": 0.7256181061186697,
       "work": null
      },
      "compiler": {
       "median": 0.07510573649999999,
       "ratio": 1.8204246110051865,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-warm",
      "label": "Check, nothing changed",
      "sergeant": {
       "median": 0.008141286499999999,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0386831955,
       "ratio": 4.667434365464423,
       "work": null
      },
      "compiler": {
       "median": 0.066001476,
       "ratio": 8.61461054203935,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0215675435,
        "ratio": 2.6005974263557303,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.19301995700000002,
        "ratio": 24.067416538926985,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.2250522945,
        "ratio": 27.37215937524276,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.0948626025,
        "ratio": 12.184417790312406,
        "work": {
         "reused": 25,
         "ran": 0
        }
       }
      }
     },
     {
      "id": "check-hub",
      "label": "Check after editing a shared file",
      "sergeant": {
       "median": 0.021436398,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.040849433000000004,
       "ratio": 1.8517879657058405,
       "work": null
      },
      "compiler": {
       "median": 0.10394827949999999,
       "ratio": 4.898012057167186,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.19405620099999998,
        "ratio": 9.060728589659467,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.7761154715,
        "ratio": 35.88665163279818,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.427039346,
        "ratio": 19.84061767774598,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.327323229,
        "ratio": 14.767162682484745,
        "work": {
         "reused": 0,
         "ran": 25
        }
       }
      }
     },
     {
      "id": "check-hub-body",
      "label": "Check after editing inside a function",
      "sergeant": {
       "median": 0.020591382499999998,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0395304195,
       "ratio": 1.974603849825111,
       "work": null
      },
      "compiler": {
       "median": 0.10070425599999999,
       "ratio": 4.888891531147708,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.201498992,
        "ratio": 10.108197734390501,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.785037899,
        "ratio": 38.412761983346755,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.428495296,
        "ratio": 20.88033116239276,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.330760418,
        "ratio": 17.332456197722806,
        "work": {
         "reused": 0,
         "ran": 25
        }
       }
      }
     },
     {
      "id": "check-leaf",
      "label": "Check after editing a leaf file",
      "sergeant": {
       "median": 0.025031349,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.041739248500000006,
       "ratio": 1.6310104113563946,
       "work": null
      },
      "compiler": {
       "median": 0.09750980749999999,
       "ratio": 3.7402163053055353,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.06473513,
        "ratio": 2.569616118069442,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.3037447295,
        "ratio": 12.13405162355312,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.329023639,
        "ratio": 12.598307027289055,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.151229754,
        "ratio": 5.895667229675389,
        "work": {
         "reused": 24,
         "ran": 1
        }
       }
      }
     },
     {
      "id": "check-leaf-daemon",
      "label": "The same, daemon running",
      "sergeant": {
       "median": 0.01416481,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.039482116,
       "ratio": 2.886220206153734,
       "work": null
      },
      "compiler": {
       "median": 0.0931041675,
       "ratio": 6.582549911723794,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-fresh",
      "label": "Check in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.007404122,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.02752148,
        "ratio": 3.719829397318902,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.685883922,
        "ratio": 505.8359111568195,
        "work": {
         "reused": 25,
         "ran": 0
        }
       }
      }
     },
     {
      "id": "test-cold",
      "label": "Test, cold",
      "sergeant": {
       "median": 0.055630185,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.0593137255,
       "ratio": 1.0502975249150204,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.060986465000000004,
        "ratio": 1.0779401517860292,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.5883516369999999,
        "ratio": 10.724950749029668,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.32714229650000004,
        "ratio": 5.921825737229355,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.135834673,
        "ratio": 37.77660052829232,
        "work": {
         "reused": 0,
         "ran": 25
        }
       }
      }
     },
     {
      "id": "test-warm",
      "label": "Test, nothing changed",
      "sergeant": {
       "median": 0.0106028525,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0612870055,
       "ratio": 5.704574347971612,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.023308797,
        "ratio": 2.107557842461629,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.214512976,
        "ratio": 19.18082387114159,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.22450797849999998,
        "ratio": 20.964537245147625,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.107696454,
        "ratio": 9.473295667857158,
        "work": {
         "reused": 25,
         "ran": 0
        }
       }
      }
     },
     {
      "id": "test-fresh",
      "label": "Test in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.013457463,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0270550715,
        "ratio": 2.0222390810760054,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 4.316079392000001,
        "ratio": 329.33911257224725,
        "work": {
         "reused": 25,
         "ran": 0
        }
       }
      }
     },
     {
      "id": "test-hub",
      "label": "Test after editing a shared file",
      "sergeant": {
       "median": 0.0270199675,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.060254960999999996,
       "ratio": 2.218561729556561,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.05763533,
        "ratio": 2.1583549224570553,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.6331112185000001,
        "ratio": 23.37616973942334,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.333912133,
        "ratio": 12.252714563729139,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3084642605,
        "ratio": 11.325164868048464,
        "work": {
         "reused": 0,
         "ran": 25
        }
       }
      }
     },
     {
      "id": "test-leaf",
      "label": "Test after editing a leaf file",
      "sergeant": {
       "median": 0.009789629000000001,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0600622685,
       "ratio": 5.938466979097491,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0296660125,
        "ratio": 2.9986808481680924,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.277119773,
        "ratio": 28.360168425166368,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.2293776415,
        "ratio": 24.433398086134964,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.14244855750000002,
        "ratio": 15.213004744234363,
        "work": {
         "reused": 24,
         "ran": 1
        }
       }
      }
     }
    ]
   },
   {
    "files": 10050,
    "units": 250,
    "tests": 2000,
    "rows": [
     {
      "id": "check-cold",
      "label": "Check, cold",
      "sergeant": {
       "median": 0.354025876,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.2237377775,
       "ratio": 0.6148277315719298,
       "work": null
      },
      "compiler": {
       "median": 0.382096958,
       "ratio": 1.060142813985339,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.8193788715,
        "ratio": 5.124357867166079,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 6.196119546,
        "ratio": 17.796745121246783,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.832159343,
        "ratio": 14.189787938151708,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 5.89676793,
        "ratio": 17.448611181088484,
        "work": {
         "reused": 0,
         "ran": 250
        }
       }
      }
     },
     {
      "id": "types-cold",
      "label": "Types alone, cold",
      "sergeant": {
       "median": 0.242711547,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.1393644245,
       "ratio": 0.5634026039912272,
       "work": null
      },
      "compiler": {
       "median": 0.332135087,
       "ratio": 1.3892653146266896,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-warm",
      "label": "Check, nothing changed",
      "sergeant": {
       "median": 0.0347564975,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.255752843,
       "ratio": 8.91945206422297,
       "work": null
      },
      "compiler": {
       "median": 0.5042028555,
       "ratio": 17.448628774982073,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0660148075,
        "ratio": 2.1504706743975723,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.37274815299999997,
        "ratio": 12.399725275135065,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 3.1158931635,
        "ratio": 108.25058880276913,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.20970020550000001,
        "ratio": 5.624291724173192,
        "work": {
         "reused": 250,
         "ran": 0
        }
       }
      }
     },
     {
      "id": "check-hub",
      "label": "Check after editing a shared file",
      "sergeant": {
       "median": 0.134890655,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.199187228,
       "ratio": 1.515966088332996,
       "work": null
      },
      "compiler": {
       "median": 0.769986226,
       "ratio": 5.727774423321442,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.7899325045,
        "ratio": 13.428277063797697,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 6.4479448545,
        "ratio": 49.08623755223869,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.6746972495,
        "ratio": 34.830998698131594,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 3.639280515,
        "ratio": 25.733467851554984,
        "work": {
         "reused": 0,
         "ran": 250
        }
       }
      }
     },
     {
      "id": "check-hub-body",
      "label": "Check after editing inside a function",
      "sergeant": {
       "median": 0.224474936,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.3577188815,
       "ratio": 1.5010368015677928,
       "work": null
      },
      "compiler": {
       "median": 1.303611415,
       "ratio": 3.6138671368210664,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 3.6916141795,
        "ratio": 14.313372062527298,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 21.7682236325,
        "ratio": 56.35487830733781,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 12.712731247,
        "ratio": 40.78247549765078,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 9.941662567000002,
        "ratio": 34.28321440566601,
        "work": {
         "reused": 0,
         "ran": 250
        }
       }
      }
     },
     {
      "id": "check-leaf",
      "label": "Check after editing a leaf file",
      "sergeant": {
       "median": 0.16825166200000002,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.26233986,
       "ratio": 1.5521530477621825,
       "work": null
      },
      "compiler": {
       "median": 0.7235305175,
       "ratio": 4.102142575292229,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.13202695050000002,
        "ratio": 0.7987129331902783,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.5542373185,
        "ratio": 3.4403879799436066,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 2.9747439525,
        "ratio": 17.688809772987902,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.3245816065,
        "ratio": 2.0538655257741283,
        "work": {
         "reused": 249,
         "ran": 1
        }
       }
      }
     },
     {
      "id": "check-leaf-daemon",
      "label": "The same, daemon running",
      "sergeant": {
       "median": 0.081262343,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.208017397,
       "ratio": 2.5197996368478646,
       "work": null
      },
      "compiler": {
       "median": 0.5852565735,
       "ratio": 7.144197999766111,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-fresh",
      "label": "Check in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.05353146,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.125484084,
        "ratio": 2.4378602834854846,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 5.0597400895,
        "ratio": 107.11574772303355,
        "work": {
         "reused": 250,
         "ran": 0
        }
       }
      }
     },
     {
      "id": "test-cold",
      "label": "Test, cold",
      "sergeant": {
       "median": 0.355840307,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.7509986865,
       "ratio": 1.9581201538640713,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.5377610685,
        "ratio": 1.5710961716452783,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 5.768111939500001,
        "ratio": 16.225056183426197,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.5044390945,
        "ratio": 13.823187401299444,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 14.8665756995,
        "ratio": 51.93858853158408,
        "work": {
         "reused": 0,
         "ran": 250
        }
       }
      }
     },
     {
      "id": "test-warm",
      "label": "Test, nothing changed",
      "sergeant": {
       "median": 0.0709770475,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.755198101,
       "ratio": 10.484525367528212,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.089328293,
        "ratio": 1.1370274749151015,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.386903069,
        "ratio": 5.154157207821948,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 3.2215970215,
        "ratio": 43.87738963509577,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.2875228105,
        "ratio": 4.039275047586594,
        "work": {
         "reused": 250,
         "ran": 0
        }
       }
      }
     },
     {
      "id": "test-fresh",
      "label": "Test in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.1015038275,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.4712930675,
        "ratio": 2.611328654947672,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 31.311483614000004,
        "ratio": 265.16589044732257,
        "work": {
         "reused": 250,
         "ran": 0
        }
       }
      }
     },
     {
      "id": "test-hub",
      "label": "Test after editing a shared file",
      "sergeant": {
       "median": 0.2939977335,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.8458220855,
       "ratio": 3.208612870852097,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.713420713,
        "ratio": 3.254825315383087,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 7.01683493,
        "ratio": 24.985155950711864,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.625944959,
        "ratio": 21.716096361483867,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 14.5393910045,
        "ratio": 46.4161182584413,
        "work": {
         "reused": 0,
         "ran": 250
        }
       }
      }
     },
     {
      "id": "test-leaf",
      "label": "Test after editing a leaf file",
      "sergeant": {
       "median": 0.053694218,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6794815815,
       "ratio": 12.722532259876406,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.096518481,
        "ratio": 1.7791219181471798,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.4499883515,
        "ratio": 8.271077261877766,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 3.4748774465,
        "ratio": 64.71925836521649,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.2690884645,
        "ratio": 4.947235108142861,
        "work": {
         "reused": 249,
         "ran": 1
        }
       }
      }
     }
    ]
   }
  ]
 },
 "linuxDirect": {
  "date": "2026-12-21",
  "commit": "e7dde9b",
  "machine": "Apple Silicon, 10 vCPUs, Linux VM in OrbStack",
  "cores": 10,
  "checker": "tsrs 7.1.0-beta.tsrs1",
  "bun": "1.4.4",
  "rounds": 6,
  "versions": {},
  "sizes": [
   {
    "files": 1005,
    "units": 25,
    "tests": 200,
    "rows": [
     {
      "id": "check-cold",
      "label": "Check, cold",
      "sergeant": {
       "median": 0.049227405,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.039897545,
       "ratio": 0.7977211778785274,
       "work": null
      },
      "compiler": {
       "median": 0.08061415250000001,
       "ratio": 1.5597973004584136,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "types-cold",
      "label": "Types alone, cold",
      "sergeant": {
       "median": 0.039166461,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.030329622,
       "ratio": 0.8032383841849493,
       "work": null
      },
      "compiler": {
       "median": 0.0804443195,
       "ratio": 2.0437950187708886,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-warm",
      "label": "Check, nothing changed",
      "sergeant": {
       "median": 0.009645048,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.03888369,
       "ratio": 4.155698502481932,
       "work": null
      },
      "compiler": {
       "median": 0.067595665,
       "ratio": 7.681686308765371,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-hub",
      "label": "Check after editing a shared file",
      "sergeant": {
       "median": 0.021012074999999998,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.038547565,
       "ratio": 1.7519411841483894,
       "work": null
      },
      "compiler": {
       "median": 0.1108027745,
       "ratio": 5.362788479632156,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-hub-body",
      "label": "Check after editing inside a function",
      "sergeant": {
       "median": 0.02193568,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0371637305,
       "ratio": 1.6954240304611314,
       "work": null
      },
      "compiler": {
       "median": 0.0951955985,
       "ratio": 4.4862644996192085,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-leaf",
      "label": "Check after editing a leaf file",
      "sergeant": {
       "median": 0.027482475,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0390173565,
       "ratio": 1.4201463028481789,
       "work": null
      },
      "compiler": {
       "median": 0.0963311405,
       "ratio": 3.597403510658404,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-leaf-daemon",
      "label": "The same, daemon running",
      "sergeant": {
       "median": 0.013959842,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0387301695,
       "ratio": 2.720496512449396,
       "work": null
      },
      "compiler": {
       "median": 0.092234972,
       "ratio": 7.391678226128974,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-fresh",
      "label": "Check in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.007534796,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-cold",
      "label": "Test, cold",
      "sergeant": {
       "median": 0.0552724915,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.06584814350000001,
       "ratio": 1.1664567308309097,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-warm",
      "label": "Test, nothing changed",
      "sergeant": {
       "median": 0.010263006000000002,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.062257121,
       "ratio": 5.857227057416428,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-fresh",
      "label": "Test in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.0112550275,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-hub",
      "label": "Test after editing a shared file",
      "sergeant": {
       "median": 0.033894666000000004,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.065273789,
       "ratio": 1.9536785572210082,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-leaf",
      "label": "Test after editing a leaf file",
      "sergeant": {
       "median": 0.01001061,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0606816195,
       "ratio": 6.017033507544518,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     }
    ]
   },
   {
    "files": 10050,
    "units": 250,
    "tests": 2000,
    "rows": [
     {
      "id": "check-cold",
      "label": "Check, cold",
      "sergeant": {
       "median": 0.285231691,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.18653523700000002,
       "ratio": 0.6735394786003648,
       "work": null
      },
      "compiler": {
       "median": 0.38659479350000003,
       "ratio": 1.2381051698177346,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "types-cold",
      "label": "Types alone, cold",
      "sergeant": {
       "median": 0.22664148950000002,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.129510119,
       "ratio": 0.5734939119708162,
       "work": null
      },
      "compiler": {
       "median": 0.31970435799999997,
       "ratio": 1.4236169805665848,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-warm",
      "label": "Check, nothing changed",
      "sergeant": {
       "median": 0.0282319755,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.20636764400000002,
       "ratio": 7.6533193345804555,
       "work": null
      },
      "compiler": {
       "median": 0.376814517,
       "ratio": 13.787798560639239,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-hub",
      "label": "Check after editing a shared file",
      "sergeant": {
       "median": 0.1326314545,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2136033775,
       "ratio": 1.6125833161248138,
       "work": null
      },
      "compiler": {
       "median": 0.7738561495,
       "ratio": 5.863578720558419,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-hub-body",
      "label": "Check after editing inside a function",
      "sergeant": {
       "median": 0.136277269,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.208666958,
       "ratio": 1.5431805903101545,
       "work": null
      },
      "compiler": {
       "median": 0.5158572665000001,
       "ratio": 3.8120971852463934,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-leaf",
      "label": "Check after editing a leaf file",
      "sergeant": {
       "median": 0.1223416565,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.1918153855,
       "ratio": 1.5726287815210322,
       "work": null
      },
      "compiler": {
       "median": 0.5681783395,
       "ratio": 4.658190465905805,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-leaf-daemon",
      "label": "The same, daemon running",
      "sergeant": {
       "median": 0.07547767,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.195396804,
       "ratio": 2.552553840773702,
       "work": null
      },
      "compiler": {
       "median": 0.5928671464999999,
       "ratio": 7.983595221630214,
       "work": null
      },
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-fresh",
      "label": "Check in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.043475094000000006,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-cold",
      "label": "Test, cold",
      "sergeant": {
       "median": 0.17210030599999998,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.0527874069999998,
       "ratio": 5.253675960970635,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-warm",
      "label": "Test, nothing changed",
      "sergeant": {
       "median": 0.042386257499999996,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.646094653,
       "ratio": 15.393850132164896,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-fresh",
      "label": "Test in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.06261441200000001,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-hub",
      "label": "Test after editing a shared file",
      "sergeant": {
       "median": 0.11782415900000001,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.6372086425,
       "ratio": 5.381641584951912,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-leaf",
      "label": "Test after editing a leaf file",
      "sergeant": {
       "median": 0.040837224500000005,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6136989015000001,
       "ratio": 14.892494786976322,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     }
    ]
   }
  ]
 },
 "windows": {
  "date": "2026-12-19",
  "commit": "d94a596",
  "machine": "AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, Windows 11",
  "cores": 32,
  "checker": "tsrs 7.1.0-beta.tsrs1",
  "bun": "1.4.4",
  "rounds": 6,
  "versions": {},
  "sizes": [
   {
    "files": 1005,
    "units": 25,
    "tests": 200,
    "rows": [
     {
      "id": "check-cold",
      "label": "Check, cold",
      "sergeant": {
       "median": 0.17900490000000002,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.19751105,
       "ratio": 1.0883841613568384,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "types-cold",
      "label": "Types alone, cold",
      "sergeant": {
       "median": 0.18341675,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.1776607,
       "ratio": 0.9682835572677222,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-warm",
      "label": "Check, nothing changed",
      "sergeant": {
       "median": 0.0523678,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.1808591,
       "ratio": 3.4740980290256536,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-hub",
      "label": "Check after editing a shared file",
      "sergeant": {
       "median": 0.0855806,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.1758201,
       "ratio": 2.090577208164618,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-hub-body",
      "label": "Check after editing inside a function",
      "sergeant": {
       "median": 0.08308355,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.17598625,
       "ratio": 2.124744790996506,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-leaf",
      "label": "Check after editing a leaf file",
      "sergeant": {
       "median": 0.1033319,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.1731172,
       "ratio": 1.6672289650978085,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-leaf-daemon",
      "label": "The same, daemon running",
      "sergeant": {
       "median": 0.0998236,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.1739569,
       "ratio": 1.7478781913948758,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-fresh",
      "label": "Check in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.05211125,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-cold",
      "label": "Test, cold",
      "sergeant": {
       "median": 0.21070945000000002,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.23391445,
       "ratio": 1.0982374953387186,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-warm",
      "label": "Test, nothing changed",
      "sergeant": {
       "median": 0.05455045,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.21774585,
       "ratio": 3.980327042245887,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-fresh",
      "label": "Test in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.06159345,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-hub",
      "label": "Test after editing a shared file",
      "sergeant": {
       "median": 0.16945205000000002,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.2326995,
       "ratio": 1.3765694467267027,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-leaf",
      "label": "Test after editing a leaf file",
      "sergeant": {
       "median": 0.05508235,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2208483,
       "ratio": 4.0578285156798835,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     }
    ]
   },
   {
    "files": 10050,
    "units": 250,
    "tests": 2000,
    "rows": [
     {
      "id": "check-cold",
      "label": "Check, cold",
      "sergeant": {
       "median": 0.88096675,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.68519635,
       "ratio": 0.7593010279584206,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "types-cold",
      "label": "Types alone, cold",
      "sergeant": {
       "median": 1.098214,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.6526073,
       "ratio": 0.5903183891221843,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-warm",
      "label": "Check, nothing changed",
      "sergeant": {
       "median": 0.14661345,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6122638,
       "ratio": 4.20850228710336,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-hub",
      "label": "Check after editing a shared file",
      "sergeant": {
       "median": 0.31283165,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.62547945,
       "ratio": 1.979519425591018,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-hub-body",
      "label": "Check after editing inside a function",
      "sergeant": {
       "median": 0.30403729999999995,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.5825102,
       "ratio": 1.9553738571514805,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-leaf",
      "label": "Check after editing a leaf file",
      "sergeant": {
       "median": 0.2974048,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.62612865,
       "ratio": 2.094713317027283,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-leaf-daemon",
      "label": "The same, daemon running",
      "sergeant": {
       "median": 0.3077271,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.6206148,
       "ratio": 2.013369747151225,
       "work": null
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "check-fresh",
      "label": "Check in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.5625381,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-cold",
      "label": "Test, cold",
      "sergeant": {
       "median": 0.5267501,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.93719005,
       "ratio": 3.6264803058468447,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-warm",
      "label": "Test, nothing changed",
      "sergeant": {
       "median": 0.14682620000000002,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.8775176500000001,
       "ratio": 12.737514385205507,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-fresh",
      "label": "Test in a fresh checkout, cache shared",
      "sergeant": {
       "median": 0.6024626,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-hub",
      "label": "Test after editing a shared file",
      "sergeant": {
       "median": 0.43797945,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.9166234,
       "ratio": 4.43633040541096,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     },
     {
      "id": "test-leaf",
      "label": "Test after editing a leaf file",
      "sergeant": {
       "median": 0.14969535,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.88063065,
       "ratio": 12.576969043031937,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": null,
       "nx": null,
       "moon": null,
       "bazel": null
      }
     }
    ]
   }
  ]
 }
};
