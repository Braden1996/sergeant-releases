// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.
window.BENCHMARKS = {
 "rivalNames": {
  "turbo": "Turborepo",
  "nx": "Nx",
  "moon": "Moon",
  "bazel": "Bazel"
 },
 "linux": {
  "date": "2026-11-30",
  "commit": "2c5dbc1",
  "machine": "Apple Silicon, 4 vCPUs, Linux VM in OrbStack",
  "cores": 4,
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
       "median": 0.1287972235,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.0456936035,
       "ratio": 0.3592610134057702,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.40403929699999996,
        "ratio": 3.0471402631783713,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 1.3596209245000002,
        "ratio": 10.94183338415607,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.691040047,
        "ratio": 5.412045786568911,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.4174888340000003,
        "ratio": 18.23276305702993,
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
       "median": 0.0217805255,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.07636079700000001,
       "ratio": 3.1565866839315055,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.026756544,
        "ratio": 1.16847615189669,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.2475876795,
        "ratio": 11.530920164715184,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.328749183,
        "ratio": 14.312580357476214,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1050202905,
        "ratio": 4.739024251151167,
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
       "median": 0.1080350675,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.104368502,
       "ratio": 0.9318554037033603,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.403862277,
        "ratio": 3.7772733653662036,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 1.3208167895,
        "ratio": 12.229580428406196,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.6875781455,
        "ratio": 6.560171820990604,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.6046855664999999,
        "ratio": 5.3586167562791385,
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
       "median": 0.0263210255,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.062109674499999996,
       "ratio": 2.3159202149478793,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.33884722,
        "ratio": 13.030654333562936,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 1.2257866205,
        "ratio": 46.118488008784084,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.58130784,
        "ratio": 21.071358417667042,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.49853961450000006,
        "ratio": 18.48235184660797,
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
       "median": 0.0332880555,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.056883260500000005,
       "ratio": 1.6257287058336476,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0762482765,
        "ratio": 2.306584494052351,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.338820554,
        "ratio": 10.380898377214578,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.332329813,
        "ratio": 9.91547890909564,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.1589344185,
        "ratio": 5.151443757062425,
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
       "median": 0.012885503999999999,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.053758837000000004,
       "ratio": 4.184817932700814,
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
       "median": 0.023013326,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.027166575999999998,
        "ratio": 1.1430002275011666,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.1017194315000003,
        "ratio": 131.28240958928552,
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
       "median": 0.16423570650000002,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.063666271,
       "ratio": 0.39148574180359746,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.080833318,
        "ratio": 0.47543966413044403,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.9381684145,
        "ratio": 5.707348971138493,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.33310685100000004,
        "ratio": 2.0137563768396487,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.8740144725,
        "ratio": 17.296083129486313,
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
       "median": 0.01143001,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0650731605,
       "ratio": 6.219834107331602,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.0240163485,
        "ratio": 2.0704082172065688,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.2170677775,
        "ratio": 20.067747999520098,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.22938080449999998,
        "ratio": 20.145268283826848,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1201485335,
        "ratio": 10.123940268127981,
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
       "median": 0.015086327,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.02651467,
        "ratio": 1.7554177606208508,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.9955130905000003,
        "ratio": 266.43998517653495,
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
       "median": 0.118076189,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.06436528899999999,
       "ratio": 0.5218538217462065,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.07566413350000001,
        "ratio": 0.6340442841276337,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.8958366295,
        "ratio": 7.673403039476672,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.3329032685,
        "ratio": 2.8064832430844504,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3746446605,
        "ratio": 3.1176645853823373,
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
       "median": 0.011368573,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0669189855,
       "ratio": 5.889363027108635,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.035971814500000004,
        "ratio": 3.035246726697217,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.33276958199999995,
        "ratio": 29.060888012402046,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.33030055150000004,
        "ratio": 28.6398370583789,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.162148175,
        "ratio": 12.919445221040807,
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
       "median": 1.3630132855000001,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.2567883045,
       "ratio": 0.1971299800863945,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 3.5098581935,
        "ratio": 2.4892054535829793,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 11.304434555,
        "ratio": 8.50718771202016,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 7.481198566,
        "ratio": 5.460345966648764,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 7.7920602070000005,
        "ratio": 5.6103664832266835,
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
       "median": 0.0894160285,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 4.055912216,
       "ratio": 45.12639563469917,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.064743454,
        "ratio": 0.6682528785171387,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.3556490395,
        "ratio": 3.687564732802433,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 3.344142055,
        "ratio": 37.34492073571782,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.128649161,
        "ratio": 1.4017488157018403,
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
       "median": 1.2862236055,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 4.3602908455,
       "ratio": 3.4153124959260324,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 3.714799996,
        "ratio": 2.8881482918725547,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 11.457145197500001,
        "ratio": 8.9162368560128,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 8.0319354895,
        "ratio": 6.016646445320564,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 5.457782155,
        "ratio": 3.913014782971008,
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
       "median": 0.115747164,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.8611497155,
       "ratio": 32.946966897694786,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 3.4374576489999997,
        "ratio": 28.003893537761297,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 11.2259730065,
        "ratio": 92.35419667830229,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 7.8568467485,
        "ratio": 64.35881182276331,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 4.289948691999999,
        "ratio": 37.06350037218832,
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
       "median": 0.11609133599999999,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.79684939,
       "ratio": 35.27850612696928,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.123490515,
        "ratio": 1.065568511791218,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.515269326,
        "ratio": 4.39469175741666,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 3.8035302609999997,
        "ratio": 33.4467138075964,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.197669751,
        "ratio": 1.7953830378418243,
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
       "median": 0.0590367435,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.869662614,
       "ratio": 66.42554165847733,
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
       "median": 0.1182267135,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.0857448505,
        "ratio": 0.7364203867766096,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 4.820906995,
        "ratio": 39.86390741494598,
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
       "median": 0.54433489,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.746596189,
       "ratio": 1.474993844475153,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.7916024615,
        "ratio": 1.4841832301982212,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 8.441667527500002,
        "ratio": 15.64901907153976,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.5964557945,
        "ratio": 9.65726728622114,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 12.298358774499999,
        "ratio": 23.627201280906974,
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
       "median": 0.0686369765,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6842654960000001,
       "ratio": 9.609934343074107,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.0810138455,
        "ratio": 1.0809131658642694,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.36335059049999996,
        "ratio": 4.8074782622246435,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 3.6852425705,
        "ratio": 52.28525318194531,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1508287255,
        "ratio": 2.164443590684618,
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
       "median": 0.124438246,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.14985584400000002,
        "ratio": 1.213195687840389,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 11.976425013499998,
        "ratio": 93.2493986499511,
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
       "median": 0.43416072650000004,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.8266774995,
       "ratio": 1.9389451639426012,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.8907561774999999,
        "ratio": 2.2466377529958166,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 9.003618677999999,
        "ratio": 20.418505622621456,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 6.0973228365,
        "ratio": 14.754443992951655,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 6.182454203,
        "ratio": 12.812041078634783,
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
       "median": 0.071587703,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.715066797,
       "ratio": 9.575053086343315,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.11646755,
        "ratio": 1.4807173533362388,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.465587072,
        "ratio": 6.6555330583840036,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 4.594552168,
        "ratio": 60.13639448845514,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.2622471185,
        "ratio": 2.8947444620914102,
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
  "date": "2026-11-30",
  "commit": "2c5dbc1",
  "machine": "Apple Silicon, 4 vCPUs, Linux VM in OrbStack",
  "cores": 4,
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
       "median": 0.1544506575,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.054578274999999996,
       "ratio": 0.3615465393936992,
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
       "median": 0.021134404500000002,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0603972275,
       "ratio": 2.8685503129680114,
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
       "median": 0.0951997165,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.07825702200000001,
       "ratio": 0.8106612934142159,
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
       "median": 0.027012753,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.069303771,
       "ratio": 2.5445586708248635,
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
       "median": 0.0325064365,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0591277335,
       "ratio": 1.8574544599430096,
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
       "median": 0.013790126,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.056298746499999996,
       "ratio": 3.9979820626382767,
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
       "median": 0.023131666,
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
       "median": 0.1693125075,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.06486641600000001,
       "ratio": 0.38327765633369715,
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
       "median": 0.0098213305,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.06404166950000001,
       "ratio": 6.533924666199618,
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
       "median": 0.0130956075,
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
       "median": 0.11172064200000001,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.0621164285,
       "ratio": 0.5457900771954889,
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
       "median": 0.0100236635,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.06294255,
       "ratio": 6.103971407237812,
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
       "median": 1.1444349040000001,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.24173141050000002,
       "ratio": 0.23151544024691095,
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
       "median": 0.10143802199999999,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 4.3678284985,
       "ratio": 42.51383019064076,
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
       "median": 0.990763426,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 4.403651959499999,
       "ratio": 4.412278069494412,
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
       "median": 0.12454414150000001,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 4.2428763545,
       "ratio": 34.171493868082074,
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
       "median": 0.1143792495,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 4.06870621,
       "ratio": 36.95977436564716,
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
       "median": 0.060130913999999994,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.8608630935,
       "ratio": 63.01596870505845,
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
       "median": 0.11223023900000001,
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
       "median": 0.3281401105,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.71597472,
       "ratio": 2.191827082670333,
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
       "median": 0.052696051499999993,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6586681475,
       "ratio": 13.095803840352524,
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
       "median": 0.072601691,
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
       "median": 0.264547129,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.6667217155,
       "ratio": 2.489311868010968,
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
       "median": 0.05290928,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.7177972745,
       "ratio": 13.560348182499295,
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
  "date": "2026-12-01",
  "commit": "553e7ff",
  "machine": "AMD Ryzen 9 9950X3D 16-Core Processor          , 32 threads, Windows 11",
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
       "median": 0.25538945,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.18730449999999998,
       "ratio": 0.7095959093615227,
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
       "median": 0.1001808,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.18402780000000002,
       "ratio": 1.8230146972642358,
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
       "median": 0.2383159,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.22458414999999998,
       "ratio": 0.9458895210013407,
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
       "median": 0.11706520000000001,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.18744555000000002,
       "ratio": 1.6878463933669132,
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
       "median": 0.1339497,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.18217375000000002,
       "ratio": 1.3906439861794255,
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
       "median": 0.05407525,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.17810284999999998,
       "ratio": 3.2655832879576794,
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
       "median": 0.1246816,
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
       "median": 0.25674985,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.21372069999999999,
       "ratio": 0.8320439545196608,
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
       "median": 0.0557763,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.22177995,
       "ratio": 4.072342677931793,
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
       "median": 0.0667571,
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
       "median": 0.23225225,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.21009505,
       "ratio": 0.8833873395069501,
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
       "median": 0.0548322,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.30034245,
       "ratio": 4.960097049972295,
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
       "median": 1.80997785,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.725492,
       "ratio": 0.4179207533592222,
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
       "median": 0.63822465,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 8.25482665,
       "ratio": 13.173283693219286,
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
       "median": 1.805105,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 10.302511849999998,
       "ratio": 5.3349905959440544,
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
       "median": 0.7251430999999999,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 9.545700499999999,
       "ratio": 13.399468975034377,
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
       "median": 0.7183804,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 9.92481435,
       "ratio": 13.58844034337309,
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
       "median": 0.20883895000000002,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 9.61292355,
       "ratio": 46.554647979523686,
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
       "median": 0.9323369,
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
       "median": 0.71443955,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 2.0696722000000003,
       "ratio": 2.925707568258223,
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
       "median": 0.20194745,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.99223035,
       "ratio": 9.968279677098975,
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
       "median": 0.3289908,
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
       "median": 0.6209938,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.9380601,
       "ratio": 3.0657275222943055,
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
       "median": 0.18502425,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.8985824,
       "ratio": 10.454654194562192,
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
