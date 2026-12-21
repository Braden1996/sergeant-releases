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
  "commit": "d6189b0",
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
       "median": 0.0501967085,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.042447208,
       "ratio": 0.8464885642098697,
       "work": null
      },
      "compiler": {
       "median": 0.087060709,
       "ratio": 1.783082367165104,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.2096396455,
        "ratio": 4.226224637543968,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.859687105,
        "ratio": 16.944438989900192,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.430838688,
        "ratio": 8.874162356886455,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.028065688,
        "ratio": 39.603063271809404,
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
       "median": 0.0415846665,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.035802375,
       "ratio": 0.8287405938002023,
       "work": null
      },
      "compiler": {
       "median": 0.079632334,
       "ratio": 1.9769914505029145,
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
       "median": 0.010823771,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.042870228999999996,
       "ratio": 3.9569563660156533,
       "work": null
      },
      "compiler": {
       "median": 0.0818833545,
       "ratio": 7.641800650582882,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0220492915,
        "ratio": 2.046668269320839,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.21928075,
        "ratio": 20.529080237833334,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.225861625,
        "ratio": 22.317510480727513,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.10017918749999999,
        "ratio": 9.78310820450251,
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
       "median": 0.0224445835,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.043632021,
       "ratio": 2.0140527111513737,
       "work": null
      },
      "compiler": {
       "median": 0.1223935835,
       "ratio": 5.496853994594906,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.21867189650000002,
        "ratio": 10.06959526181345,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.941227,
        "ratio": 42.15278660611177,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.43521229100000003,
        "ratio": 19.702154368127815,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3682823755,
        "ratio": 16.740273255898273,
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
       "median": 0.0243422085,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0480256665,
       "ratio": 1.970223569752275,
       "work": null
      },
      "compiler": {
       "median": 0.11042091700000001,
       "ratio": 4.774266563559269,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.23753849999999999,
        "ratio": 9.53680859035732,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.9810122505000001,
        "ratio": 40.814588269093726,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.48311868799999996,
        "ratio": 19.201801215961897,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.39493520849999997,
        "ratio": 16.81626492773475,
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
       "median": 0.030799357,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0433780615,
       "ratio": 1.462261499877095,
       "work": null
      },
      "compiler": {
       "median": 0.109238866,
       "ratio": 3.612970533296602,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.074550068,
        "ratio": 2.4314301509578558,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.360812595,
        "ratio": 11.666454928974874,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.3279488905,
        "ratio": 10.614509424780925,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.1620119625,
        "ratio": 5.3379546771948965,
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
       "median": 0.0161172565,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.044852047,
       "ratio": 2.6935805197156144,
       "work": null
      },
      "compiler": {
       "median": 0.111502105,
       "ratio": 6.9671766560045745,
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
       "median": 0.012133427499999998,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.030965404000000002,
        "ratio": 2.4618736178703955,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.682641306,
        "ratio": 304.77959751286653,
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
       "median": 0.061234972,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.066748891,
       "ratio": 1.0858015447249227,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0648492165,
        "ratio": 1.0609969785109974,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.695895599,
        "ratio": 11.534725791688288,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.329116854,
        "ratio": 5.403040383687642,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.4779721849999996,
        "ratio": 40.86047574834401,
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
       "median": 0.0139907685,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.069895238,
       "ratio": 4.943691022437332,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.023374871499999998,
        "ratio": 1.5622258303807801,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.219163839,
        "ratio": 15.488642236435998,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.2771079635,
        "ratio": 19.99526767549945,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1178183195,
        "ratio": 8.9243783035187,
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
       "median": 0.015829193,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.031818116,
        "ratio": 2.0742120761761007,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 4.1498465885,
        "ratio": 280.63349200339815,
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
       "median": 0.034281647,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.06849177349999999,
       "ratio": 1.9976978126434835,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0679780005,
        "ratio": 1.9005735001992614,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.7511619205,
        "ratio": 22.144310767200757,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.327698952,
        "ratio": 9.54338531973421,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3721908305,
        "ratio": 10.747279829856897,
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
       "median": 0.0126741375,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0746516545,
       "ratio": 5.92533723415724,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.037715579,
        "ratio": 2.8625526294920283,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.33792328699999996,
        "ratio": 25.7713626923638,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.32694821949999997,
        "ratio": 21.975285514762625,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.16368470400000001,
        "ratio": 13.260100826564829,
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
       "median": 0.36601030450000005,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.24224495899999998,
       "ratio": 0.666318258674641,
       "work": null
      },
      "compiler": {
       "median": 0.490483506,
       "ratio": 1.3358037421301774,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.4118734809999998,
        "ratio": 6.44002910183163,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 8.075028516,
        "ratio": 22.57921937277809,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 6.2949274235,
        "ratio": 17.53618997676709,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 7.0812288195,
        "ratio": 18.51803470631623,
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
       "median": 0.24967249149999998,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.1735787885,
       "ratio": 0.6930613916594004,
       "work": null
      },
      "compiler": {
       "median": 0.43292467599999995,
       "ratio": 1.6811599623034037,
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
       "median": 0.037244889,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2850544775,
       "ratio": 7.077948190898129,
       "work": null
      },
      "compiler": {
       "median": 0.5497608039999999,
       "ratio": 13.233670310443802,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.073932339,
        "ratio": 2.012650075182217,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.6808398680000001,
        "ratio": 17.318251523323454,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 4.2801772785,
        "ratio": 113.24172799701697,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1795859605,
        "ratio": 5.063450247900983,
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
       "median": 0.128284948,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.22832727349999998,
       "ratio": 1.7980944606637743,
       "work": null
      },
      "compiler": {
       "median": 0.8772913585,
       "ratio": 7.211548428518193,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.1563271335,
        "ratio": 16.78188639306416,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 7.6886073370000005,
        "ratio": 59.88614180231334,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.8228263909999995,
        "ratio": 45.76389617643579,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 4.000055505000001,
        "ratio": 30.688790470125404,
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
       "median": 0.128774075,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2428886075,
       "ratio": 1.8674861532612161,
       "work": null
      },
      "compiler": {
       "median": 0.601565922,
       "ratio": 4.689921998956964,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.0066536145000002,
        "ratio": 16.094079726521663,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 7.2671083544999995,
        "ratio": 54.58618320211153,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.4292289245,
        "ratio": 42.61282627416191,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 3.692168721,
        "ratio": 29.52464233024301,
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
       "median": 0.1098613495,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.21779379599999998,
       "ratio": 1.9512971593026749,
       "work": null
      },
      "compiler": {
       "median": 0.742839134,
       "ratio": 6.062096925977803,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.107267295,
        "ratio": 0.9544504772121959,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.44871064,
        "ratio": 4.084340836218779,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 3.1018401815,
        "ratio": 27.443169786170568,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.2246221335,
        "ratio": 2.029760253484926,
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
       "median": 0.13456842400000002,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.4480193515,
       "ratio": 3.0194683271574587,
       "work": null
      },
      "compiler": {
       "median": 1.428543258,
       "ratio": 9.636209549880027,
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
       "median": 0.0791274775,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.1615139505,
        "ratio": 2.16400252643048,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 8.791265117,
        "ratio": 110.55589225239919,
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
       "median": 0.3932239625,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.7982376155000002,
       "ratio": 4.847218218182656,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.847512108,
        "ratio": 2.5856000607064855,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 9.402134642,
        "ratio": 28.69191435344465,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 8.533715452500001,
        "ratio": 21.583405542878253,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 17.7922429,
        "ratio": 48.26343409210041,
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
       "median": 0.0728215395,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.9616207935000001,
       "ratio": 13.856415046934249,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.071534234,
        "ratio": 1.1476664256901712,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.4059568775,
        "ratio": 5.861469616119297,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 4.0595206305,
        "ratio": 54.99670202618232,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.206221649,
        "ratio": 3.1489474507565833,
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
       "median": 0.098147022,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.1266106775,
        "ratio": 1.198940751940337,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 14.976536268,
        "ratio": 156.52233958571725,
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
       "median": 0.194525484,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.920954046,
       "ratio": 4.924918075167448,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.628848624,
        "ratio": 3.199048057663256,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 6.567737644999999,
        "ratio": 36.852153076422724,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.0743906805,
        "ratio": 28.39021806142779,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 6.6648608199999995,
        "ratio": 38.39058321618725,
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
       "median": 0.06503463500000001,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.8620617740000001,
       "ratio": 13.253736727829583,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0789954645,
        "ratio": 1.2450865141954508,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.5205573215,
        "ratio": 8.122277314132726,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 4.6349736935,
        "ratio": 72.52153597863149,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.28296228700000003,
        "ratio": 4.5851469374643665,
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
  "commit": "d6189b0",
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
       "median": 0.045417834,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.0371261045,
       "ratio": 0.797596027566692,
       "work": null
      },
      "compiler": {
       "median": 0.074783771,
       "ratio": 1.5940108074642128,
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
       "median": 0.037111687500000004,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.029811645499999997,
       "ratio": 0.8000353280366137,
       "work": null
      },
      "compiler": {
       "median": 0.0791029795,
       "ratio": 2.1192059697692005,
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
       "median": 0.008474958000000001,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.038405062000000004,
       "ratio": 4.753329410848889,
       "work": null
      },
      "compiler": {
       "median": 0.076149833,
       "ratio": 9.520822251877538,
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
       "median": 0.020837292,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0398988745,
       "ratio": 1.8382757530162326,
       "work": null
      },
      "compiler": {
       "median": 0.120816125,
       "ratio": 6.000878190161842,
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
       "median": 0.021809020999999998,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0417753335,
       "ratio": 2.0342116756916306,
       "work": null
      },
      "compiler": {
       "median": 0.10150208299999999,
       "ratio": 4.9079174130457535,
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
       "median": 0.0275801045,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0380808125,
       "ratio": 1.4090409882081214,
       "work": null
      },
      "compiler": {
       "median": 0.093921667,
       "ratio": 3.32178400906722,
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
       "median": 0.015741146,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0383805625,
       "ratio": 2.4427558612985862,
       "work": null
      },
      "compiler": {
       "median": 0.0986699165,
       "ratio": 6.520616493506838,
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
       "median": 0.010065771,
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
       "median": 0.0446429795,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.058321542000000004,
       "ratio": 1.2891157969505542,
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
       "median": 0.0097689375,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.060725375,
       "ratio": 6.211651034745918,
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
       "median": 0.011485313,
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
       "median": 0.026975063,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.0553954585,
       "ratio": 1.9890229372077681,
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
       "median": 0.0103505625,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0606722295,
       "ratio": 5.717742994519499,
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
       "median": 0.30749225,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.249222542,
       "ratio": 0.7706016971869816,
       "work": null
      },
      "compiler": {
       "median": 0.5786118545000001,
       "ratio": 1.5406441187250957,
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
       "median": 0.2196685625,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.18028058400000002,
       "ratio": 0.8145564550327582,
       "work": null
      },
      "compiler": {
       "median": 0.400129354,
       "ratio": 1.7481740281807199,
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
       "median": 0.0315282705,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.20747197950000001,
       "ratio": 6.638320035513962,
       "work": null
      },
      "compiler": {
       "median": 0.3374627085,
       "ratio": 10.602282497849588,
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
       "median": 0.1110843125,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.1942814375,
       "ratio": 1.755696665162377,
       "work": null
      },
      "compiler": {
       "median": 0.7377930625,
       "ratio": 6.573427710319693,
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
       "median": 0.10766995800000001,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.194651875,
       "ratio": 1.7945963392304558,
       "work": null
      },
      "compiler": {
       "median": 0.500154813,
       "ratio": 4.6717056700781505,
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
       "median": 0.10764672950000001,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.21747579150000002,
       "ratio": 1.9615631805272258,
       "work": null
      },
      "compiler": {
       "median": 0.6278760004999999,
       "ratio": 5.8322661149110235,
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
       "median": 0.0633545835,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.20136814600000003,
       "ratio": 3.299889190225253,
       "work": null
      },
      "compiler": {
       "median": 0.5895090215,
       "ratio": 9.382116344376083,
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
       "median": 0.038412292,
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
       "median": 0.160842938,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.6305893965,
       "ratio": 3.95975499304759,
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
       "median": 0.046730667000000004,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6188810005000001,
       "ratio": 13.284500040130782,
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
       "median": 0.064051396,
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
       "median": 0.118665271,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.620547146,
       "ratio": 5.19098628448976,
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
       "median": 0.045211437,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6075111045,
       "ratio": 13.497973188286052,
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
