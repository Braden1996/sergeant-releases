// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.
window.BENCHMARKS = {
 "rivalNames": {
  "turbo": "Turborepo",
  "nx": "Nx",
  "moon": "Moon",
  "bazel": "Bazel"
 },
 "linux": {
  "date": "2026-12-04",
  "commit": "3d01a4f",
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
       "median": 0.078699345,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.041850285,
       "ratio": 0.541296647635845,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.250357456,
        "ratio": 3.057759647898145,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.924105065,
        "ratio": 10.614302342490108,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.5348815025,
        "ratio": 6.081661820793123,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.1062573885,
        "ratio": 27.001928056454403,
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
       "median": 0.0076034215,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.055035912500000006,
       "ratio": 7.237669365776093,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.020550214,
        "ratio": 2.695530984333901,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.19168884549999998,
        "ratio": 24.003144753447568,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.22878446800000002,
        "ratio": 30.320035423144656,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.091621575,
        "ratio": 12.12380942314974,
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
       "median": 0.055402600999999996,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.0772968195,
       "ratio": 1.4669942088823738,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.214869818,
        "ratio": 3.989268838511064,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.79978397,
        "ratio": 15.1986339820135,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.434393589,
        "ratio": 7.8630303234573935,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.41214953649999997,
        "ratio": 7.428761377652924,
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
       "median": 0.0262206075,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.061660184,
       "ratio": 2.283151790165369,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.2239394525,
        "ratio": 8.39296637298558,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.8509910985,
        "ratio": 30.454378886910252,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.4335937945,
        "ratio": 16.523770320573533,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3828943765,
        "ratio": 13.414809343260503,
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
       "median": 0.0282874275,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0545058265,
       "ratio": 1.98852958477953,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0687204575,
        "ratio": 2.47352951679109,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.3090840065,
        "ratio": 10.731234401637957,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.23038355700000002,
        "ratio": 8.330371418559817,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.146653675,
        "ratio": 5.165199112730335,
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
       "median": 0.027626466500000002,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.051317004,
       "ratio": 1.8958020248371124,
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
       "median": 0.010933828,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.025297897,
        "ratio": 2.2447138341719604,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 2.5919410505,
        "ratio": 234.17933143032246,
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
       "median": 0.06701228549999999,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.0582465685,
       "ratio": 0.855353613427977,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.05742192,
        "ratio": 0.8232372591788314,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.5776120650000001,
        "ratio": 8.437864429420655,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.32828407000000004,
        "ratio": 4.733948146990946,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.3417050105,
        "ratio": 33.752670366775256,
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
       "median": 0.007696775499999999,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.058606695,
       "ratio": 7.414134119885491,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.022420658,
        "ratio": 2.8173659480123856,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.193719977,
        "ratio": 24.57527522765889,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.23102749700000003,
        "ratio": 30.392573856026928,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.0970007185,
        "ratio": 13.518335178209947,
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
       "median": 0.008115339499999999,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.027178986000000002,
        "ratio": 3.233138258621833,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.496994121,
        "ratio": 429.519522011358,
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
       "median": 0.034060592,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.064342859,
       "ratio": 1.8244008435700587,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.0724919695,
        "ratio": 2.189156424017814,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.833390331,
        "ratio": 22.948002537941374,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.4353893005,
        "ratio": 11.457277840376168,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.43292022999999996,
        "ratio": 11.188478847665374,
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
       "median": 0.014837362,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.064273005,
       "ratio": 4.690444229165548,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.03140923,
        "ratio": 2.356811750579207,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.2817267065,
        "ratio": 21.239255577980927,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.331327351,
        "ratio": 22.079495756831772,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.15240054749999998,
        "ratio": 10.880953022367787,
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
       "median": 0.4446704565,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.206672249,
       "ratio": 0.47719577644461936,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.111972829,
        "ratio": 5.373706535615598,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 5.929160135,
        "ratio": 13.6154977646167,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 6.355405385499999,
        "ratio": 14.905680876947125,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 6.0337744835,
        "ratio": 14.07263183698448,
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
       "median": 0.0293959305,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 4.244660123,
       "ratio": 126.85501876339573,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.057587212,
        "ratio": 1.9023660583667095,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.3221455285,
        "ratio": 11.037492218153059,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 2.803154022,
        "ratio": 94.80173075399557,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.153115696,
        "ratio": 4.915150522977968,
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
       "median": 0.430049617,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 4.476690501,
       "ratio": 10.063232401150774,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.9471428580000003,
        "ratio": 6.712309639302972,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 8.022668914499999,
        "ratio": 17.544610596690152,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 8.141135252,
        "ratio": 17.908944029197002,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 5.6503352175,
        "ratio": 12.906841783555135,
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
       "median": 0.1180894965,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.8760383965,
       "ratio": 37.19062280066689,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.149376572,
        "ratio": 19.520728506782127,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 6.2339223145,
        "ratio": 55.85077764254695,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 6.558970686,
        "ratio": 58.910803866604354,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 3.794308376,
        "ratio": 35.718496033535985,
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
       "median": 0.08759558149999999,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.6637964105,
       "ratio": 41.19532886891187,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.104038828,
        "ratio": 1.1377123061717342,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.426035841,
        "ratio": 4.751961964521048,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 2.4027631425,
        "ratio": 27.06710710051092,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.1927575635,
        "ratio": 2.1713126036437878,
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
       "median": 0.0906214835,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 3.536010019,
       "ratio": 39.57569699035674,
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
       "median": 0.0410707175,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.090719569,
        "ratio": 2.1229530200125137,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.4491722664999998,
        "ratio": 86.97624637993451,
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
       "median": 0.387408733,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.641948513,
       "ratio": 1.7653696754242587,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.43218417099999995,
        "ratio": 1.1029412470728377,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 4.0207909885,
        "ratio": 11.626328235821319,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 3.9395834704999997,
        "ratio": 9.95384302204184,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 11.2087128295,
        "ratio": 28.955399374609527,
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
       "median": 0.0511904265,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6337820325000001,
       "ratio": 12.912563985978982,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.07961046050000001,
        "ratio": 1.676310584961004,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.3330487635,
        "ratio": 6.598841248366962,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 2.50323831,
        "ratio": 51.714174841092046,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.17880483749999998,
        "ratio": 3.0059144329475536,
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
       "median": 0.0516726555,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.18247146050000002,
        "ratio": 3.018841657519104,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 11.1725987615,
        "ratio": 210.26672348207978,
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
       "median": 0.417534599,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.7240005855,
       "ratio": 1.7084317908353266,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.49834009,
        "ratio": 1.232923690953133,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 4.918669029,
        "ratio": 13.041853237723853,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.631350146000001,
        "ratio": 11.464489857854804,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 8.047815039,
        "ratio": 18.75456745413566,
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
       "median": 0.074228971,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6430429515,
       "ratio": 8.399143593257557,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.07835296350000001,
        "ratio": 1.0888984155213715,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.4070484525,
        "ratio": 5.427175242236246,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 2.914278713,
        "ratio": 41.364354456638765,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.269396316,
        "ratio": 3.478611282434038,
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
  "date": "2026-12-04",
  "commit": "3d01a4f",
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
       "median": 0.07134336,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.037005218500000006,
       "ratio": 0.5173463662248142,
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
       "median": 0.009595010000000001,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.049538035,
       "ratio": 5.135399735334576,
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
       "median": 0.055779693500000005,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.073695831,
       "ratio": 1.312615307352383,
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
       "median": 0.0230861025,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0534642025,
       "ratio": 2.315858931811159,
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
       "median": 0.030059535,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0514563165,
       "ratio": 1.7488005163153262,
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
       "median": 0.028711715999999998,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.05129898200000001,
       "ratio": 1.7781068771791397,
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
       "median": 0.009432509,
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
       "median": 0.06488570099999999,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.057735767,
       "ratio": 0.8848271693870036,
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
       "median": 0.0078231665,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0568270535,
       "ratio": 7.33678836310549,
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
       "median": 0.008188252,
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
       "median": 0.0284558605,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.058715814,
       "ratio": 2.055132465158917,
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
       "median": 0.0136468645,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.061507641,
       "ratio": 4.482362853828347,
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
       "median": 0.337209093,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.1953728565,
       "ratio": 0.5675662530968186,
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
       "median": 0.0277774885,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 3.6394610944999997,
       "ratio": 130.6154006121967,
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
       "median": 0.28041765949999997,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 5.5994014095,
       "ratio": 20.28706229474823,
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
       "median": 0.11557234250000001,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 4.5611695,
       "ratio": 39.46404300318759,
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
       "median": 0.0916900755,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 4.3722572255,
       "ratio": 43.7296861416927,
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
       "median": 0.0894110675,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 4.1127533685,
       "ratio": 46.482104097004026,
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
       "median": 0.038566148499999994,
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
       "median": 0.243602516,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.666049542,
       "ratio": 2.68672712987461,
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
       "median": 0.0204019425,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.7314599675,
       "ratio": 35.531183893567466,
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
       "median": 0.0347845735,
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
       "median": 0.1910632795,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.6746243409999999,
       "ratio": 3.2955330603621737,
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
       "median": 0.054422910000000005,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6372001970000001,
       "ratio": 11.725784378104438,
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
  "date": "2026-12-04",
  "commit": "3d01a4f",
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
       "median": 0.25302075,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.14383515,
       "ratio": 0.5875771268153295,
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
       "median": 0.03944375,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.15601365,
       "ratio": 4.138149134092641,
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
       "median": 0.2473783,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.19673645,
       "ratio": 0.7636175577018592,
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
       "median": 0.09470110000000001,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.14796199999999998,
       "ratio": 1.5942626991873357,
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
       "median": 0.11020094999999999,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.18511905,
       "ratio": 1.6675867081303053,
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
       "median": 0.10463215000000001,
       "work": {
        "reused": 4018,
        "ran": 1009
       }
      },
      "plain": {
       "median": 0.14358925,
       "ratio": 1.385346882091961,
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
       "median": 0.037426100000000004,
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
       "median": 0.18546435,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.17611745,
       "ratio": 0.969028735086926,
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
       "median": 0.03533905,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.17051670000000002,
       "ratio": 4.988712040312388,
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
       "median": 0.0344299,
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
       "median": 0.1541891,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.18124715000000002,
       "ratio": 1.231542753193033,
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
       "median": 0.04481765,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.16642849999999998,
       "ratio": 3.689636563211118,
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
       "median": 0.68704135,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.60046805,
       "ratio": 0.8884170289121317,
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
       "median": 0.1254573,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 5.6952184,
       "ratio": 44.35552473101019,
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
       "median": 1.5815372,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 9.3646901,
       "ratio": 8.011541345285064,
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
       "median": 0.4961535,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 5.86502625,
       "ratio": 11.566487860823159,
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
       "median": 0.5770425,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 6.11327485,
       "ratio": 9.93122028343261,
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
       "median": 0.4509946,
       "work": {
        "reused": 40198,
        "ran": 10054
       }
      },
      "plain": {
       "median": 5.97438935,
       "ratio": 13.646059651521076,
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
       "median": 0.15149875000000002,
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
       "median": 0.59809705,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.6824637,
       "ratio": 2.6511805976366456,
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
       "median": 0.1157397,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.62814615,
       "ratio": 14.013180589707934,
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
       "median": 0.12035015,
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
       "median": 0.58917695,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.75046695,
       "ratio": 3.0570688703190956,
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
       "median": 0.17519934999999998,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.5838302,
       "ratio": 9.097298655255356,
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
