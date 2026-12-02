// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.
window.BENCHMARKS = {
 "rivalNames": {
  "turbo": "Turborepo",
  "nx": "Nx",
  "moon": "Moon",
  "bazel": "Bazel"
 },
 "linux": {
  "date": "2026-12-02",
  "commit": "9979899",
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
       "median": 0.0549607585,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.040502007,
       "ratio": 0.7320864629305743,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.22775016850000002,
        "ratio": 4.014449541016667,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.761665501,
        "ratio": 13.695456870081797,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.4338194285,
        "ratio": 7.86286589337173,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 1.8176280375,
        "ratio": 32.747634430968766,
        "work": {
         "reused": 0,
         "ran": 25
        }
       }
      }
     },
     {
      "id": "check-warm",
      "label": "Check, nothing changed",
      "sergeant": {
       "median": 0.021583825,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.060362667499999995,
       "ratio": 2.8988126357764212,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.022971343999999998,
        "ratio": 1.1075927761011093,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.220679782,
        "ratio": 10.619165612012774,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.2309493095,
        "ratio": 11.06923851546517,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1023479645,
        "ratio": 4.740251170082521,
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
       "median": 0.0431173995,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.07915153750000001,
       "ratio": 1.8451841586214575,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.234034139,
        "ratio": 5.401555198190857,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.861525052,
        "ratio": 19.61276724319322,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.434898093,
        "ratio": 10.149789175886562,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3507364165,
        "ratio": 8.060283929794753,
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
       "median": 0.0247096125,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.060497355,
       "ratio": 2.4870468833559602,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.2158981845,
        "ratio": 8.846436527551027,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.8333334265,
        "ratio": 33.82993122475184,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.436341842,
        "ratio": 17.80481446148226,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3631294005,
        "ratio": 14.721026215203306,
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
       "median": 0.0301489595,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0567740895,
       "ratio": 1.8595601169388658,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0758515845,
        "ratio": 2.497388718658355,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.325867931,
        "ratio": 10.954747285225306,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.335335126,
        "ratio": 11.244554280416942,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.1520806045,
        "ratio": 4.8652887810566074,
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
       "median": 0.033932141,
       "work": {
        "reused": 4018,
        "ran": 1009
       }
      },
      "plain": {
       "median": 0.0544046345,
       "ratio": 1.5420853648079038,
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
       "median": 0.0222727405,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.025722069,
        "ratio": 1.136505889679609,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 2.6297180195,
        "ratio": 116.26478247076938,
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
       "median": 0.0627266225,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.0610635625,
       "ratio": 0.9672073689563807,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.060117146499999996,
        "ratio": 0.9848086014932984,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.588680364,
        "ratio": 9.206262790056583,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.3335312535,
        "ratio": 5.298281096021784,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.1834305855,
        "ratio": 34.980412154025394,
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
       "median": 0.011334922,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.06047098,
       "ratio": 5.390932866851241,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.021940324,
        "ratio": 1.9565734207214778,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.2033850145,
        "ratio": 17.999789573963604,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.229932957,
        "ratio": 20.040577128347152,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.10221440200000001,
        "ratio": 8.769287599307068,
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
       "median": 0.014143126499999999,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.0251614655,
        "ratio": 1.8120754806835708,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.1902432335,
        "ratio": 222.9631410848865,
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
       "median": 0.1205615025,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.061639853,
       "ratio": 0.5173171956115231,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.0581606495,
        "ratio": 0.4882735547040565,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.6365866945,
        "ratio": 5.19420089833694,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.3316745685,
        "ratio": 2.760114942619713,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.29922823750000005,
        "ratio": 2.5391146948163112,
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
       "median": 0.011794671,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.059454627499999996,
       "ratio": 5.120406881413806,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.031494998499999996,
        "ratio": 2.685797195002015,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.28954516799999996,
        "ratio": 24.83676059150946,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.23098226849999998,
        "ratio": 19.261506849393335,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.1346511915,
        "ratio": 12.055221748179111,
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
       "median": 0.3101052025,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.194796859,
       "ratio": 0.6411840293812487,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.0879304025,
        "ratio": 7.04596506694017,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 5.792154995500001,
        "ratio": 19.921027632477937,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.57426744,
        "ratio": 19.453728665762767,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 5.864898126,
        "ratio": 19.69108518972284,
        "work": {
         "reused": 0,
         "ran": 250
        }
       }
      }
     },
     {
      "id": "check-warm",
      "label": "Check, nothing changed",
      "sergeant": {
       "median": 0.07486239850000001,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 3.7016102670000004,
       "ratio": 49.05107216950918,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0534122605,
        "ratio": 0.7067663401279641,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.3288435725,
        "ratio": 4.238628017136405,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 3.520142806,
        "ratio": 45.72336160826557,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1266019315,
        "ratio": 1.6548391051315758,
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
       "median": 0.18981580399999998,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 3.9048847655000003,
       "ratio": 20.428869490182215,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.0152048385,
        "ratio": 10.477602918296974,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 6.3157308155,
        "ratio": 30.568879826482085,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.638884008,
        "ratio": 28.921793091966585,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 3.6782203835000002,
        "ratio": 19.184940290454332,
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
       "median": 0.1010553415,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.7108437985,
       "ratio": 35.90827221870724,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.76527822,
        "ratio": 17.848696262923482,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 6.077885761499999,
        "ratio": 58.837028164217735,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.4173697445,
        "ratio": 54.32413284613496,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 3.6122248700000004,
        "ratio": 35.19936548277787,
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
       "median": 0.090063584,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.582370923,
       "ratio": 39.79155073785101,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.1030282595,
        "ratio": 1.1191632731461372,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.449500087,
        "ratio": 4.991397438071243,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 3.5220497065,
        "ratio": 39.59765634581567,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.19530621250000002,
        "ratio": 2.2069403692668494,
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
       "median": 0.173655695,
       "work": {
        "reused": 40198,
        "ran": 10054
       }
      },
      "plain": {
       "median": 3.6578343354999996,
       "ratio": 20.855955182009254,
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
       "median": 0.090184456,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.08048191,
        "ratio": 0.8957743878441345,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.3538592775,
        "ratio": 37.67111767944374,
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
       "median": 0.262568272,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.6553464204999999,
       "ratio": 2.62525232964179,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.45741251699999996,
        "ratio": 1.7398987625388462,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 4.1901420345,
        "ratio": 15.746610266913175,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.525521766500001,
        "ratio": 17.873967378604974,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 10.820165347,
        "ratio": 39.66085665044423,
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
       "median": 0.0489187285,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6513394945,
       "ratio": 13.162848006620802,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.0545487935,
        "ratio": 1.0888015974759722,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.333950984,
        "ratio": 6.90397047161244,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 3.792703618,
        "ratio": 79.44621815272507,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1677981665,
        "ratio": 3.565670879364425,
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
       "median": 0.09445783299999999,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.099773208,
        "ratio": 1.041871445720815,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 11.148900262,
        "ratio": 114.72263141716378,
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
       "median": 0.4295755485,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.7294237655,
       "ratio": 1.8618504884715317,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.4993118515,
        "ratio": 1.2436316177037612,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 5.3180591925,
        "ratio": 12.170635127483171,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 6.004254155,
        "ratio": 14.771085968804618,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 6.577127358,
        "ratio": 14.808413064025345,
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
       "median": 0.058643453,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6735699319999999,
       "ratio": 11.510938122543507,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.076447293,
        "ratio": 1.2835674290531878,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.46225697600000004,
        "ratio": 7.903496947903262,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 4.353175145,
        "ratio": 75.72269514981939,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.2847578505,
        "ratio": 4.344437291460128,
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
  "date": "2026-12-02",
  "commit": "9979899",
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
       "median": 0.048888829499999994,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.034590640000000006,
       "ratio": 0.6842364861995324,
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
       "median": 0.0199819315,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0531844065,
       "ratio": 2.6849827658053473,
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
       "median": 0.0391916135,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.070992653,
       "ratio": 1.8469318079005435,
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
       "median": 0.0240475715,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0526550535,
       "ratio": 2.2228526793638053,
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
       "median": 0.030452625,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.057140443,
       "ratio": 1.8784425846534476,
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
       "median": 0.034356224000000005,
       "work": {
        "reused": 4018,
        "ran": 1009
       }
      },
      "plain": {
       "median": 0.0525638035,
       "ratio": 1.5461681833853578,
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
       "median": 0.0206837635,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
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
       "median": 0.057423088,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.0552230915,
       "ratio": 0.9694188940368861,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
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
       "median": 0.011811567,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.057392672,
       "ratio": 4.807437649541194,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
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
       "median": 0.013443482,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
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
       "median": 0.10376435849999999,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.056392277500000004,
       "ratio": 0.5392812523394486,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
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
       "median": 0.011954546,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.070170071,
       "ratio": 5.456729604247427,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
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
       "median": 0.2511303455,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.17207939049999998,
       "ratio": 0.6994841431780217,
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
       "median": 0.07239213,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 3.588526884,
       "ratio": 50.020182161566474,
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
       "median": 0.18237360549999998,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 3.753858492,
       "ratio": 20.90822336445096,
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
       "median": 0.08926558700000001,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.699670024,
       "ratio": 41.806922293451095,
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
       "median": 0.088266963,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.632690698,
       "ratio": 41.058742332996076,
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
       "median": 0.173675929,
       "work": {
        "reused": 40198,
        "ran": 10054
       }
      },
      "plain": {
       "median": 3.746712715,
       "ratio": 21.569991850111307,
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
       "median": 0.088038755,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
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
       "median": 0.213515729,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.6232229615,
       "ratio": 2.8894447008613264,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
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
       "median": 0.050896514000000004,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6541675025,
       "ratio": 12.947564413072811,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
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
       "median": 0.0630265395,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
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
       "median": 0.26058841450000003,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.6199226525,
       "ratio": 2.3776921632843453,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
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
       "median": 0.049285162,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.616498741,
       "ratio": 12.518210522612481,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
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
  "date": "2026-12-02",
  "commit": "9979899",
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
       "median": 0.11740285,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.14206685,
       "ratio": 1.2258337141460267,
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
       "median": 0.0761024,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.15622685,
       "ratio": 2.0282551566390237,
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
       "median": 0.1147283,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.17469695000000002,
       "ratio": 1.527793683309353,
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
       "median": 0.08842815,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.1587545,
       "ratio": 1.752664220365844,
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
       "median": 0.10217545,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.1633561,
       "ratio": 1.5845310367553318,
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
       "median": 0.118649,
       "work": {
        "reused": 4018,
        "ran": 1009
       }
      },
      "plain": {
       "median": 0.15677175,
       "ratio": 1.3366872413018844,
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
       "median": 0.0869505,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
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
       "median": 0.18103315,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.18058580000000002,
       "ratio": 0.9871278729897033,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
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
       "median": 0.0391181,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.1670992,
       "ratio": 4.277045042559713,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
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
       "median": 0.04579515,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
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
       "median": 0.17616225,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.20139390000000001,
       "ratio": 1.1184099262156462,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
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
       "median": 0.043103050000000004,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.1746873,
       "ratio": 4.10871120488169,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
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
       "median": 0.46258140000000003,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.5878989,
       "ratio": 1.2038343107063527,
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
       "median": 0.441957,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 5.31066705,
       "ratio": 12.090417683580611,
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
       "median": 0.6767939000000001,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 5.69866335,
       "ratio": 8.421869594732373,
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
       "median": 0.45958185,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 5.31494235,
       "ratio": 11.512094322688338,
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
       "median": 0.44534435,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 5.1444516,
       "ratio": 11.56753723420292,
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
       "median": 0.36917089999999997,
       "work": {
        "reused": 40198,
        "ran": 10054
       }
      },
      "plain": {
       "median": 5.2571362,
       "ratio": 14.318521078069208,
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
       "median": 0.73946705,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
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
       "median": 0.47365545,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.6792992,
       "ratio": 3.5633395963409766,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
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
       "median": 0.14032175000000002,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.63260705,
       "ratio": 11.402219854343912,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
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
       "median": 0.63656455,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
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
       "median": 0.4372576,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.66213355,
       "ratio": 3.7672964935442974,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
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
       "median": 0.1459085,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.6380321,
       "ratio": 11.363101733220308,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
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
