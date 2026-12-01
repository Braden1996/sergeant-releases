// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.
window.BENCHMARKS = {
 "rivalNames": {
  "turbo": "Turborepo",
  "nx": "Nx",
  "moon": "Moon",
  "bazel": "Bazel"
 },
 "linux": {
  "date": "2026-12-01",
  "commit": "553e7ff",
  "machine": "Intel(R) Xeon(R) 6975P-C, 2 CPUs, Linux",
  "cores": 2,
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
       "median": 0.3816010145,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.2281822585,
       "ratio": 0.5813336358094752,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.236350584,
        "ratio": 5.797221701331503,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 6.0073555805000005,
        "ratio": 15.699307551450016,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.85970339,
        "ratio": 7.363558215762371,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 7.2203164905,
        "ratio": 19.016529593287764,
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
       "median": 0.047936999,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2622870815,
       "ratio": 5.475772528649378,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.073908704,
        "ratio": 1.5422736144343023,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.5514797204999999,
        "ratio": 11.760180265559546,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.451770933,
        "ratio": 9.420933683286956,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.2410301855,
        "ratio": 4.905930219946068,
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
       "median": 0.298599828,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.3408634825,
       "ratio": 1.1424262690332017,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.345006136,
        "ratio": 7.831716635725914,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.979294047,
        "ratio": 20.00532520941195,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.8092860825,
        "ratio": 9.271534029173289,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.8265569035,
        "ratio": 9.479278892261268,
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
       "median": 0.060662154499999996,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2802837815,
       "ratio": 4.681100945314984,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.147017254,
        "ratio": 34.10274121446481,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.8145874305,
        "ratio": 94.74181528266726,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.616527601,
        "ratio": 42.637787258357676,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.5937524295,
        "ratio": 42.90654631294346,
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
       "median": 0.0820516925,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.26917064150000003,
       "ratio": 3.272199126208735,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.2322497705,
        "ratio": 2.830849143335055,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.8597485985,
        "ratio": 10.538481011057902,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.5518815675,
        "ratio": 6.799487566173941,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.366894517,
        "ratio": 4.55366105351559,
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
       "median": 0.0822273025,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2697900635,
       "ratio": 3.2777142481445543,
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
       "median": 0.059138455,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.080479628,
        "ratio": 1.367689064024893,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 5.314615634000001,
        "ratio": 89.84290690783476,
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
       "median": 0.23764014849999998,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.1719533265,
       "ratio": 0.7234613345684058,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.47806240450000004,
        "ratio": 2.048402800564215,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 3.9453258064999996,
        "ratio": 16.26507749135941,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.1554976815,
        "ratio": 4.66826992952361,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 8.6938486385,
        "ratio": 35.820858384244914,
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
       "median": 0.029679148,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.16751579,
       "ratio": 5.7189889977882284,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.0724973625,
        "ratio": 2.4241924543549365,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.53834768,
        "ratio": 18.720516691364907,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.4500371445,
        "ratio": 15.171928844362984,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.303649324,
        "ratio": 9.935392689002397,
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
       "median": 0.048912974,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.0788618435,
        "ratio": 1.5967246737246084,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 8.410708051499999,
        "ratio": 172.30507934009063,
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
       "median": 0.140819704,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.1659884745,
       "ratio": 1.1843009770756996,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.47395667900000005,
        "ratio": 3.37208182622037,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 4.0018121230000006,
        "ratio": 28.309104754375486,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.0602197465,
        "ratio": 7.510456938167852,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 1.733005339,
        "ratio": 12.04873375024171,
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
       "median": 0.0300662015,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.167181361,
       "ratio": 5.489452593311129,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.1086890455,
        "ratio": 3.5755728773063677,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.7257478470000001,
        "ratio": 24.38604787216896,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.4528243125,
        "ratio": 15.142155179621069,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.4049170765,
        "ratio": 12.921695928926724,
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
       "median": 4.042567495,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 1.626797439,
       "ratio": 0.40153172188112574,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 24.0087363305,
        "ratio": 6.024932043371496,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 58.4580713415,
        "ratio": 14.277091866035521,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 32.006103181499995,
        "ratio": 7.777448281920774,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 35.5186514035,
        "ratio": 8.956900149740925,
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
       "median": 0.2071520025,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 9.2309321125,
       "ratio": 42.58746081745665,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.2266939605,
        "ratio": 1.0973160367048789,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.8153178839999999,
        "ratio": 3.935782134626927,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 6.981644514,
        "ratio": 33.86407099376412,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.3216325595,
        "ratio": 1.536287832765996,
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
       "median": 3.1041953710000003,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 10.01682687,
       "ratio": 3.2506623197202495,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 24.581789667000002,
        "ratio": 7.894058212221096,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 58.977735119,
        "ratio": 19.22060738294378,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 32.981814365000005,
        "ratio": 10.646971889350478,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 27.3447997055,
        "ratio": 8.7685833384594,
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
       "median": 0.240173747,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 9.373816839500002,
       "ratio": 37.9461058376339,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 21.969966788,
        "ratio": 90.50363438858516,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 56.8746927435,
        "ratio": 238.10515168746392,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 31.0901741,
        "ratio": 130.45415432467655,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 25.5691576115,
        "ratio": 106.63077316515515,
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
       "median": 0.240561434,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 9.3578449695,
       "ratio": 39.16357585848619,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.41949508199999996,
        "ratio": 1.7285496389203,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 1.101094334,
        "ratio": 4.592341535559946,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 6.9782861665,
        "ratio": 28.883256655852467,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.5198376595,
        "ratio": 2.1446652042457712,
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
       "median": 0.247195255,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 8.837318731,
       "ratio": 34.57811059567691,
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
       "median": 0.268642264,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.4443580325,
        "ratio": 1.668833855447418,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 9.295238876500001,
        "ratio": 34.43838507471098,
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
       "median": 0.8871960305,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.5325027814999999,
       "ratio": 1.726596722547453,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 4.5255811779999995,
        "ratio": 5.076278499975736,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 36.3419641485,
        "ratio": 41.02192694555708,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 15.551032987,
        "ratio": 17.708482491534376,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 35.516743604,
        "ratio": 39.91455664456256,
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
       "median": 0.1488189815,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.5551957205,
       "ratio": 10.505334068718488,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.22990577499999998,
        "ratio": 1.8715782786399342,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.835588388,
        "ratio": 5.657865384910019,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 7.094594947499999,
        "ratio": 48.69653242235581,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.568593871,
        "ratio": 4.007235350101731,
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
       "median": 0.2227335555,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.5459847840000001,
        "ratio": 2.470935394931317,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 23.9390699975,
        "ratio": 107.10989449735634,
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
       "median": 0.578327629,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.9740410425000001,
       "ratio": 3.059503081271645,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 4.7001022485,
        "ratio": 8.020518802632955,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 36.5716880175,
        "ratio": 63.39811030679082,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 16.5512614545,
        "ratio": 29.094926272753124,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 16.838607771,
        "ratio": 28.51035083790248,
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
       "median": 0.1186271055,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.5410399524999998,
       "ratio": 12.970646656003911,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.29753426,
        "ratio": 2.5135766220150133,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 1.0340829230000002,
        "ratio": 8.509364376948383,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 7.083933076,
        "ratio": 59.68350421082813,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.6808534305,
        "ratio": 5.477617501813832,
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
  "date": "2026-12-01",
  "commit": "553e7ff",
  "machine": "Intel(R) Xeon(R) 6975P-C, 2 CPUs, Linux",
  "cores": 2,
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
       "median": 0.3816010145,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.2281822585,
       "ratio": 0.5813336358094752,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.236350584,
        "ratio": 5.797221701331503,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 6.0073555805000005,
        "ratio": 15.699307551450016,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.85970339,
        "ratio": 7.363558215762371,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 7.2203164905,
        "ratio": 19.016529593287764,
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
       "median": 0.047936999,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2622870815,
       "ratio": 5.475772528649378,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.073908704,
        "ratio": 1.5422736144343023,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.5514797204999999,
        "ratio": 11.760180265559546,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.451770933,
        "ratio": 9.420933683286956,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.2410301855,
        "ratio": 4.905930219946068,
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
       "median": 0.298599828,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.3408634825,
       "ratio": 1.1424262690332017,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.345006136,
        "ratio": 7.831716635725914,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.979294047,
        "ratio": 20.00532520941195,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.8092860825,
        "ratio": 9.271534029173289,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.8265569035,
        "ratio": 9.479278892261268,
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
       "median": 0.060662154499999996,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2802837815,
       "ratio": 4.681100945314984,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.147017254,
        "ratio": 34.10274121446481,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.8145874305,
        "ratio": 94.74181528266726,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.616527601,
        "ratio": 42.637787258357676,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.5937524295,
        "ratio": 42.90654631294346,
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
       "median": 0.0820516925,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.26917064150000003,
       "ratio": 3.272199126208735,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.2322497705,
        "ratio": 2.830849143335055,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.8597485985,
        "ratio": 10.538481011057902,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.5518815675,
        "ratio": 6.799487566173941,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.366894517,
        "ratio": 4.55366105351559,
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
       "median": 0.0822273025,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2697900635,
       "ratio": 3.2777142481445543,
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
       "median": 0.059138455,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.080479628,
        "ratio": 1.367689064024893,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 5.314615634000001,
        "ratio": 89.84290690783476,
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
       "median": 0.23764014849999998,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.1719533265,
       "ratio": 0.7234613345684058,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.47806240450000004,
        "ratio": 2.048402800564215,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 3.9453258064999996,
        "ratio": 16.26507749135941,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.1554976815,
        "ratio": 4.66826992952361,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 8.6938486385,
        "ratio": 35.820858384244914,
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
       "median": 0.029679148,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.16751579,
       "ratio": 5.7189889977882284,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.0724973625,
        "ratio": 2.4241924543549365,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.53834768,
        "ratio": 18.720516691364907,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.4500371445,
        "ratio": 15.171928844362984,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.303649324,
        "ratio": 9.935392689002397,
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
       "median": 0.048912974,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.0788618435,
        "ratio": 1.5967246737246084,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 8.410708051499999,
        "ratio": 172.30507934009063,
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
       "median": 0.140819704,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.1659884745,
       "ratio": 1.1843009770756996,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.47395667900000005,
        "ratio": 3.37208182622037,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 4.0018121230000006,
        "ratio": 28.309104754375486,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.0602197465,
        "ratio": 7.510456938167852,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 1.733005339,
        "ratio": 12.04873375024171,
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
       "median": 0.0300662015,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.167181361,
       "ratio": 5.489452593311129,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.1086890455,
        "ratio": 3.5755728773063677,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.7257478470000001,
        "ratio": 24.38604787216896,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.4528243125,
        "ratio": 15.142155179621069,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.4049170765,
        "ratio": 12.921695928926724,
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
       "median": 4.042567495,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 1.626797439,
       "ratio": 0.40153172188112574,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 24.0087363305,
        "ratio": 6.024932043371496,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 58.4580713415,
        "ratio": 14.277091866035521,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 32.006103181499995,
        "ratio": 7.777448281920774,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 35.5186514035,
        "ratio": 8.956900149740925,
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
       "median": 0.2071520025,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 9.2309321125,
       "ratio": 42.58746081745665,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.2266939605,
        "ratio": 1.0973160367048789,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.8153178839999999,
        "ratio": 3.935782134626927,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 6.981644514,
        "ratio": 33.86407099376412,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.3216325595,
        "ratio": 1.536287832765996,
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
       "median": 3.1041953710000003,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 10.01682687,
       "ratio": 3.2506623197202495,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 24.581789667000002,
        "ratio": 7.894058212221096,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 58.977735119,
        "ratio": 19.22060738294378,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 32.981814365000005,
        "ratio": 10.646971889350478,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 27.3447997055,
        "ratio": 8.7685833384594,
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
       "median": 0.240173747,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 9.373816839500002,
       "ratio": 37.9461058376339,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 21.969966788,
        "ratio": 90.50363438858516,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 56.8746927435,
        "ratio": 238.10515168746392,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 31.0901741,
        "ratio": 130.45415432467655,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 25.5691576115,
        "ratio": 106.63077316515515,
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
       "median": 0.240561434,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 9.3578449695,
       "ratio": 39.16357585848619,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.41949508199999996,
        "ratio": 1.7285496389203,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 1.101094334,
        "ratio": 4.592341535559946,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 6.9782861665,
        "ratio": 28.883256655852467,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.5198376595,
        "ratio": 2.1446652042457712,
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
       "median": 0.247195255,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 8.837318731,
       "ratio": 34.57811059567691,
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
       "median": 0.268642264,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.4443580325,
        "ratio": 1.668833855447418,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 9.295238876500001,
        "ratio": 34.43838507471098,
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
       "median": 0.8871960305,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.5325027814999999,
       "ratio": 1.726596722547453,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 4.5255811779999995,
        "ratio": 5.076278499975736,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 36.3419641485,
        "ratio": 41.02192694555708,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 15.551032987,
        "ratio": 17.708482491534376,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 35.516743604,
        "ratio": 39.91455664456256,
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
       "median": 0.1488189815,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.5551957205,
       "ratio": 10.505334068718488,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.22990577499999998,
        "ratio": 1.8715782786399342,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.835588388,
        "ratio": 5.657865384910019,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 7.094594947499999,
        "ratio": 48.69653242235581,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.568593871,
        "ratio": 4.007235350101731,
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
       "median": 0.2227335555,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.5459847840000001,
        "ratio": 2.470935394931317,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 23.9390699975,
        "ratio": 107.10989449735634,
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
       "median": 0.578327629,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.9740410425000001,
       "ratio": 3.059503081271645,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 4.7001022485,
        "ratio": 8.020518802632955,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 36.5716880175,
        "ratio": 63.39811030679082,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 16.5512614545,
        "ratio": 29.094926272753124,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 16.838607771,
        "ratio": 28.51035083790248,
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
       "median": 0.1186271055,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.5410399524999998,
       "ratio": 12.970646656003911,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.29753426,
        "ratio": 2.5135766220150133,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 1.0340829230000002,
        "ratio": 8.509364376948383,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 7.083933076,
        "ratio": 59.68350421082813,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.6808534305,
        "ratio": 5.477617501813832,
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
