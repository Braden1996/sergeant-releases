// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.
window.BENCHMARKS = {
 "rivalNames": {
  "turbo": "Turborepo",
  "nx": "Nx",
  "moon": "Moon",
  "bazel": "Bazel"
 },
 "linux": {
  "date": "2026-12-08",
  "commit": "b1aacc4",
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
       "median": 0.2076597335,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.2147486435,
       "ratio": 1.0376452373545189,
       "work": null
      },
      "compiler": {
       "median": 0.2730981485,
       "ratio": 1.296757328755445,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.9725627079999999,
        "ratio": 9.236478257355014,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.543549104,
        "ratio": 26.474148403213093,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.463238102,
        "ratio": 11.86781716577044,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 6.9181477739999995,
        "ratio": 33.88097521616103,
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
       "median": 0.1489750705,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.15814716950000002,
       "ratio": 1.0693566104262513,
       "work": null
      },
      "compiler": {
       "median": 0.288583528,
       "ratio": 1.8951856045933364,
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
       "median": 0.023932794,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.21584124500000001,
       "ratio": 9.177133699262523,
       "work": null
      },
      "compiler": {
       "median": 0.2509127775,
       "ratio": 10.59779193279979,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.07401400899999999,
        "ratio": 3.177598414899818,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.5501462785,
        "ratio": 22.993988982116278,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.44925433950000004,
        "ratio": 18.751972413147836,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.2556174615,
        "ratio": 9.828338444020675,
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
       "median": 0.061026832,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.22189118200000002,
       "ratio": 3.529235525509071,
       "work": null
      },
      "compiler": {
       "median": 0.3470045705,
       "ratio": 5.619441581148173,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.0223870935,
        "ratio": 33.65834321637384,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.6117529255,
        "ratio": 91.8189721425397,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.46219891,
        "ratio": 41.035137337624256,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.5364297485,
        "ratio": 41.289053613071275,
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
       "median": 0.058097472,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2106019825,
       "ratio": 3.649982580852997,
       "work": null
      },
      "compiler": {
       "median": 0.2641846645,
       "ratio": 4.588736811398327,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.942951607,
        "ratio": 33.005313117245045,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.452043633000001,
        "ratio": 93.09235964333251,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.357166789,
        "ratio": 40.0093650222289,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.4749118605,
        "ratio": 41.064907868379166,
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
       "median": 0.0803202015,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2131184725,
       "ratio": 2.617104613443879,
       "work": null
      },
      "compiler": {
       "median": 0.289828563,
       "ratio": 3.5853633869336914,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.21459389950000002,
        "ratio": 2.6333670196219283,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.822393055,
        "ratio": 10.266521859037173,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.5496771705,
        "ratio": 6.861754433589174,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.3858824165,
        "ratio": 4.705776477873442,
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
       "median": 0.078981967,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.217477086,
       "ratio": 2.769514700470688,
       "work": null
      },
      "compiler": {
       "median": 0.2788708675,
       "ratio": 3.4976428487709432,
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
       "median": 0.0227601705,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.075132088,
        "ratio": 3.2836854376959783,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 5.2707762615,
        "ratio": 233.28513389718503,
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
       "median": 0.19372345400000002,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.162714251,
       "ratio": 0.8537796810012516,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.4560375795,
        "ratio": 2.4316072364339245,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 3.7892692605,
        "ratio": 19.453985803862427,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.0549631289999999,
        "ratio": 5.474219433618954,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 8.251713880499999,
        "ratio": 42.9315386471207,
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
       "median": 0.028733032999999998,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.16387402550000002,
       "ratio": 5.6767579948443245,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.070818997,
        "ratio": 2.407285664814894,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.521188398,
        "ratio": 18.1945987707585,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.4475195365,
        "ratio": 15.574970744698359,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.2731693435,
        "ratio": 9.330851332540313,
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
       "median": 0.045973557,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.077206365,
        "ratio": 1.6573971912745746,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 8.0785197185,
        "ratio": 178.71832023931313,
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
       "median": 0.0820950285,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.1773724525,
       "ratio": 2.0509912211728367,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.473610883,
        "ratio": 5.637350857798232,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 3.8934418395,
        "ratio": 46.86195245924909,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.0513475135,
        "ratio": 12.436961028867053,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 1.7209885219999999,
        "ratio": 20.363713944216816,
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
       "median": 0.027258733,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.162963183,
       "ratio": 5.927169636595208,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.1074391445,
        "ratio": 3.8223419626716892,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.711907624,
        "ratio": 25.90208053570971,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.448822312,
        "ratio": 16.51406214666772,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.379335851,
        "ratio": 13.154452233144305,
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
       "median": 1.560622957,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 1.3181725255,
       "ratio": 0.8571711834706652,
       "work": null
      },
      "compiler": {
       "median": 1.763543875,
       "ratio": 1.1304708786117832,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 20.141765824,
        "ratio": 13.072417822047115,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 54.2311410895,
        "ratio": 34.81781027605474,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 28.825509001999997,
        "ratio": 18.275928585321385,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 31.769840438499998,
        "ratio": 20.357197303450818,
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
       "median": 0.8691607290000001,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.7597737769999999,
       "ratio": 0.8735819716290107,
       "work": null
      },
      "compiler": {
       "median": 1.738727149,
       "ratio": 1.9771486331311,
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
       "median": 0.07774181150000001,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.3113122105000001,
       "ratio": 16.785346055705457,
       "work": null
      },
      "compiler": {
       "median": 1.3499323495,
       "ratio": 16.76102200167452,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.22534528399999998,
        "ratio": 2.9133692787265035,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.828282045,
        "ratio": 10.492515173011977,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 6.777582012,
        "ratio": 87.62588697227912,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.3026032395,
        "ratio": 3.8150986787032855,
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
       "median": 0.261135369,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.2961971785,
       "ratio": 4.92881440337589,
       "work": null
      },
      "compiler": {
       "median": 2.5698988409999997,
       "ratio": 9.75764057578439,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 19.882529141,
        "ratio": 76.94918281840167,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 54.545659778499996,
        "ratio": 205.47619864752306,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 28.865604887,
        "ratio": 110.6977036668223,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 24.30275101,
        "ratio": 94.15559891917425,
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
       "median": 0.2572161475,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.3036946839999999,
       "ratio": 5.068085482627676,
       "work": null
      },
      "compiler": {
       "median": 1.638682607,
       "ratio": 6.237832581814482,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 20.423084328999998,
        "ratio": 77.78943040611045,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 54.4456512955,
        "ratio": 209.78179830559247,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 28.8917045215,
        "ratio": 110.54194279323735,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 23.6789540025,
        "ratio": 91.90643203838587,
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
       "median": 0.258190246,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.2966772925,
       "ratio": 5.005470896659279,
       "work": null
      },
      "compiler": {
       "median": 1.9257576285,
       "ratio": 7.4724328731939,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.407788214,
        "ratio": 1.5734520982253524,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 1.1063789195,
        "ratio": 4.291685804179739,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 6.9811120395,
        "ratio": 27.17453023607954,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.497293606,
        "ratio": 1.8379575160260142,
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
       "median": 0.25210607900000004,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.2982651915,
       "ratio": 5.135943167094004,
       "work": null
      },
      "compiler": {
       "median": 1.9415523845,
       "ratio": 7.603104018095783,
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
       "median": 0.091602426,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.4435517075,
        "ratio": 4.8415837922159515,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 9.330470010500001,
        "ratio": 102.99212597077056,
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
       "median": 0.8321389969999999,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.5534318015,
       "ratio": 1.8497220668372578,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 4.525869432,
        "ratio": 5.548348110849922,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 35.837033647,
        "ratio": 43.124988788733305,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 16.515954587,
        "ratio": 19.486387015665247,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 35.0873772825,
        "ratio": 42.30139114722191,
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
       "median": 0.11890289400000001,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.5616770199999999,
       "ratio": 13.110162362015409,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.23059301399999999,
        "ratio": 1.9470699143144086,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.8111496555,
        "ratio": 6.801690265900405,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 6.9907814285,
        "ratio": 58.70499833843881,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.5208692885,
        "ratio": 4.383992035328921,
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
       "median": 0.2176325385,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.5104055245000001,
        "ratio": 2.386320025193983,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 24.085369008,
        "ratio": 109.6175340626268,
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
       "median": 0.46734383599999996,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.73222659,
       "ratio": 3.5416982303033095,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 4.543651065500001,
        "ratio": 9.740463384257446,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 35.83245952,
        "ratio": 77.17259308851112,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 15.649365586,
        "ratio": 33.434809603925636,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 16.0718007085,
        "ratio": 34.25251888033686,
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
       "median": 0.12528821299999998,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.509892372,
       "ratio": 12.133073377744175,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.304792905,
        "ratio": 2.601780881966029,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.9754894835,
        "ratio": 7.787114208883882,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 6.876366686,
        "ratio": 54.95486685727563,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.59511691,
        "ratio": 5.095801936128783,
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
  "date": "2026-12-08",
  "commit": "b1aacc4",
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
       "median": 0.2076597335,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.2147486435,
       "ratio": 1.0376452373545189,
       "work": null
      },
      "compiler": {
       "median": 0.2730981485,
       "ratio": 1.296757328755445,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.9725627079999999,
        "ratio": 9.236478257355014,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.543549104,
        "ratio": 26.474148403213093,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.463238102,
        "ratio": 11.86781716577044,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 6.9181477739999995,
        "ratio": 33.88097521616103,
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
       "median": 0.1489750705,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.15814716950000002,
       "ratio": 1.0693566104262513,
       "work": null
      },
      "compiler": {
       "median": 0.288583528,
       "ratio": 1.8951856045933364,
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
       "median": 0.023932794,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.21584124500000001,
       "ratio": 9.177133699262523,
       "work": null
      },
      "compiler": {
       "median": 0.2509127775,
       "ratio": 10.59779193279979,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.07401400899999999,
        "ratio": 3.177598414899818,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.5501462785,
        "ratio": 22.993988982116278,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.44925433950000004,
        "ratio": 18.751972413147836,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.2556174615,
        "ratio": 9.828338444020675,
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
       "median": 0.061026832,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.22189118200000002,
       "ratio": 3.529235525509071,
       "work": null
      },
      "compiler": {
       "median": 0.3470045705,
       "ratio": 5.619441581148173,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.0223870935,
        "ratio": 33.65834321637384,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.6117529255,
        "ratio": 91.8189721425397,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.46219891,
        "ratio": 41.035137337624256,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.5364297485,
        "ratio": 41.289053613071275,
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
       "median": 0.058097472,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2106019825,
       "ratio": 3.649982580852997,
       "work": null
      },
      "compiler": {
       "median": 0.2641846645,
       "ratio": 4.588736811398327,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.942951607,
        "ratio": 33.005313117245045,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.452043633000001,
        "ratio": 93.09235964333251,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.357166789,
        "ratio": 40.0093650222289,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.4749118605,
        "ratio": 41.064907868379166,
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
       "median": 0.0803202015,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2131184725,
       "ratio": 2.617104613443879,
       "work": null
      },
      "compiler": {
       "median": 0.289828563,
       "ratio": 3.5853633869336914,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.21459389950000002,
        "ratio": 2.6333670196219283,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.822393055,
        "ratio": 10.266521859037173,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.5496771705,
        "ratio": 6.861754433589174,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.3858824165,
        "ratio": 4.705776477873442,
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
       "median": 0.078981967,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.217477086,
       "ratio": 2.769514700470688,
       "work": null
      },
      "compiler": {
       "median": 0.2788708675,
       "ratio": 3.4976428487709432,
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
       "median": 0.0227601705,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.075132088,
        "ratio": 3.2836854376959783,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 5.2707762615,
        "ratio": 233.28513389718503,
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
       "median": 0.19372345400000002,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.162714251,
       "ratio": 0.8537796810012516,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.4560375795,
        "ratio": 2.4316072364339245,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 3.7892692605,
        "ratio": 19.453985803862427,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.0549631289999999,
        "ratio": 5.474219433618954,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 8.251713880499999,
        "ratio": 42.9315386471207,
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
       "median": 0.028733032999999998,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.16387402550000002,
       "ratio": 5.6767579948443245,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.070818997,
        "ratio": 2.407285664814894,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.521188398,
        "ratio": 18.1945987707585,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.4475195365,
        "ratio": 15.574970744698359,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.2731693435,
        "ratio": 9.330851332540313,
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
       "median": 0.045973557,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.077206365,
        "ratio": 1.6573971912745746,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 8.0785197185,
        "ratio": 178.71832023931313,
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
       "median": 0.0820950285,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.1773724525,
       "ratio": 2.0509912211728367,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.473610883,
        "ratio": 5.637350857798232,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 3.8934418395,
        "ratio": 46.86195245924909,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.0513475135,
        "ratio": 12.436961028867053,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 1.7209885219999999,
        "ratio": 20.363713944216816,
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
       "median": 0.027258733,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.162963183,
       "ratio": 5.927169636595208,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.1074391445,
        "ratio": 3.8223419626716892,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.711907624,
        "ratio": 25.90208053570971,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.448822312,
        "ratio": 16.51406214666772,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.379335851,
        "ratio": 13.154452233144305,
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
       "median": 1.560622957,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 1.3181725255,
       "ratio": 0.8571711834706652,
       "work": null
      },
      "compiler": {
       "median": 1.763543875,
       "ratio": 1.1304708786117832,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 20.141765824,
        "ratio": 13.072417822047115,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 54.2311410895,
        "ratio": 34.81781027605474,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 28.825509001999997,
        "ratio": 18.275928585321385,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 31.769840438499998,
        "ratio": 20.357197303450818,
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
       "median": 0.8691607290000001,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.7597737769999999,
       "ratio": 0.8735819716290107,
       "work": null
      },
      "compiler": {
       "median": 1.738727149,
       "ratio": 1.9771486331311,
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
       "median": 0.07774181150000001,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.3113122105000001,
       "ratio": 16.785346055705457,
       "work": null
      },
      "compiler": {
       "median": 1.3499323495,
       "ratio": 16.76102200167452,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.22534528399999998,
        "ratio": 2.9133692787265035,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.828282045,
        "ratio": 10.492515173011977,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 6.777582012,
        "ratio": 87.62588697227912,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.3026032395,
        "ratio": 3.8150986787032855,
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
       "median": 0.261135369,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.2961971785,
       "ratio": 4.92881440337589,
       "work": null
      },
      "compiler": {
       "median": 2.5698988409999997,
       "ratio": 9.75764057578439,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 19.882529141,
        "ratio": 76.94918281840167,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 54.545659778499996,
        "ratio": 205.47619864752306,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 28.865604887,
        "ratio": 110.6977036668223,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 24.30275101,
        "ratio": 94.15559891917425,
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
       "median": 0.2572161475,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.3036946839999999,
       "ratio": 5.068085482627676,
       "work": null
      },
      "compiler": {
       "median": 1.638682607,
       "ratio": 6.237832581814482,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 20.423084328999998,
        "ratio": 77.78943040611045,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 54.4456512955,
        "ratio": 209.78179830559247,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 28.8917045215,
        "ratio": 110.54194279323735,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 23.6789540025,
        "ratio": 91.90643203838587,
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
       "median": 0.258190246,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.2966772925,
       "ratio": 5.005470896659279,
       "work": null
      },
      "compiler": {
       "median": 1.9257576285,
       "ratio": 7.4724328731939,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.407788214,
        "ratio": 1.5734520982253524,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 1.1063789195,
        "ratio": 4.291685804179739,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 6.9811120395,
        "ratio": 27.17453023607954,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.497293606,
        "ratio": 1.8379575160260142,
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
       "median": 0.25210607900000004,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.2982651915,
       "ratio": 5.135943167094004,
       "work": null
      },
      "compiler": {
       "median": 1.9415523845,
       "ratio": 7.603104018095783,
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
       "median": 0.091602426,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.4435517075,
        "ratio": 4.8415837922159515,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 9.330470010500001,
        "ratio": 102.99212597077056,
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
       "median": 0.8321389969999999,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.5534318015,
       "ratio": 1.8497220668372578,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 4.525869432,
        "ratio": 5.548348110849922,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 35.837033647,
        "ratio": 43.124988788733305,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 16.515954587,
        "ratio": 19.486387015665247,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 35.0873772825,
        "ratio": 42.30139114722191,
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
       "median": 0.11890289400000001,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.5616770199999999,
       "ratio": 13.110162362015409,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.23059301399999999,
        "ratio": 1.9470699143144086,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.8111496555,
        "ratio": 6.801690265900405,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 6.9907814285,
        "ratio": 58.70499833843881,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.5208692885,
        "ratio": 4.383992035328921,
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
       "median": 0.2176325385,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.5104055245000001,
        "ratio": 2.386320025193983,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 24.085369008,
        "ratio": 109.6175340626268,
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
       "median": 0.46734383599999996,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.73222659,
       "ratio": 3.5416982303033095,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 4.543651065500001,
        "ratio": 9.740463384257446,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 35.83245952,
        "ratio": 77.17259308851112,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 15.649365586,
        "ratio": 33.434809603925636,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 16.0718007085,
        "ratio": 34.25251888033686,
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
       "median": 0.12528821299999998,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.509892372,
       "ratio": 12.133073377744175,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.304792905,
        "ratio": 2.601780881966029,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.9754894835,
        "ratio": 7.787114208883882,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 6.876366686,
        "ratio": 54.95486685727563,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.59511691,
        "ratio": 5.095801936128783,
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
  "date": "2026-12-08",
  "commit": "23e5950",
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
       "median": 0.1495581,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.16570495000000002,
       "ratio": 1.0325021340205311,
       "work": null
      },
      "compiler": {
       "median": 0.15571580000000002,
       "ratio": 1.0114222706337854,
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
       "median": 0.17065415,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.1483534,
       "ratio": 0.8913031793866466,
       "work": null
      },
      "compiler": {
       "median": 0.14744645,
       "ratio": 0.8638878161778017,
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
       "median": 0.03665405,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.14293984999999998,
       "ratio": 3.903866934340348,
       "work": null
      },
      "compiler": {
       "median": 0.12945060000000003,
       "ratio": 3.5461899602565183,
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
       "median": 0.08651845,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.15475015,
       "ratio": 1.7665315038931972,
       "work": null
      },
      "compiler": {
       "median": 0.1961553,
       "ratio": 2.2987430735009795,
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
       "median": 0.0843396,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.146814,
       "ratio": 1.7543079209642625,
       "work": null
      },
      "compiler": {
       "median": 0.1672707,
       "ratio": 2.06391057712546,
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
       "median": 0.0983108,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.14952735,
       "ratio": 1.5732171041015726,
       "work": null
      },
      "compiler": {
       "median": 0.17775065,
       "ratio": 1.8133615999552224,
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
       "median": 0.06416184999999999,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.14936775,
       "ratio": 2.4799257709505635,
       "work": null
      },
      "compiler": {
       "median": 0.1755033,
       "ratio": 2.8955551223658365,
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
       "median": 0.0396227,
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
       "median": 0.19170965,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.19537320000000002,
       "ratio": 1.0225163541663527,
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
       "median": 0.04032635,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.1857095,
       "ratio": 4.5882877696523465,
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
       "median": 0.0479915,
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
       "median": 0.13125965,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.20270634999999998,
       "ratio": 1.4729671904135468,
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
       "median": 0.0402638,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.18487900000000002,
       "ratio": 4.606914070548726,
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
       "median": 0.76001215,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.5471113,
       "ratio": 0.7342549489850291,
       "work": null
      },
      "compiler": {
       "median": 0.70760505,
       "ratio": 0.9337998280745186,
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
       "median": 1.0983094,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.5558065999999999,
       "ratio": 0.5027622252034886,
       "work": null
      },
      "compiler": {
       "median": 0.8226333,
       "ratio": 0.7346894604707078,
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
       "median": 0.1424091,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6187787499999999,
       "ratio": 4.409360786917402,
       "work": null
      },
      "compiler": {
       "median": 0.77311375,
       "ratio": 5.400045620401234,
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
       "median": 0.30845235000000004,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.63149365,
       "ratio": 2.049613168713888,
       "work": null
      },
      "compiler": {
       "median": 1.29600075,
       "ratio": 4.207543617465396,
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
       "median": 0.3099265,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.63233165,
       "ratio": 2.029711290714865,
       "work": null
      },
      "compiler": {
       "median": 1.0455733,
       "ratio": 3.357875977188759,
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
       "median": 0.31530825,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.6683097499999999,
       "ratio": 2.119032608237627,
       "work": null
      },
      "compiler": {
       "median": 1.1703632499999999,
       "ratio": 3.732541704506222,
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
       "median": 0.16524614999999998,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.6565045,
       "ratio": 3.96326100186234,
       "work": null
      },
      "compiler": {
       "median": 1.1558201000000001,
       "ratio": 6.891148758307802,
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
       "median": 0.1671163,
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
       "median": 0.5438924,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.9188505,
       "ratio": 3.4424633844570813,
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
       "median": 0.13873985,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.7831975,
       "ratio": 12.852818717069985,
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
       "median": 0.17103495000000002,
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
       "median": 0.45915335,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.9746217499999998,
       "ratio": 4.294611074521764,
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
       "median": 0.14921885000000001,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.8675376,
       "ratio": 12.553793454844445,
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
