// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.
window.BENCHMARKS = {
 "rivalNames": {
  "turbo": "Turborepo",
  "nx": "Nx",
  "moon": "Moon",
  "bazel": "Bazel"
 },
 "linux": {
  "date": "2026-11-21",
  "commit": "176b920",
  "version": "0.3.0",
  "machine": "AMD EPYC 9V45 96-Core Processor, 2 CPUs, Linux",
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
       "median": 0.155067445,
       "work": {
        "reused": 0,
        "ran": 4021
       }
      },
      "plain": {
       "median": 0.1666605035,
       "ratio": 1.0792911697575,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.0051292815,
        "ratio": 13.106176945181964,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 4.968222636,
        "ratio": 32.11438975645757,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.259878833,
        "ratio": 14.854028786092618,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 6.0911813745,
        "ratio": 39.94941442128384,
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
       "median": 0.0299570985,
       "work": {
        "reused": 4021,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.1972696855,
       "ratio": 6.404642153691094,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.06670227000000001,
        "ratio": 2.20780442031457,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.4740294285,
        "ratio": 15.625619151441523,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.4456957455,
        "ratio": 14.849836024756197,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.2429546675,
        "ratio": 7.042904011136562,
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
       "median": 0.113040321,
       "work": {
        "reused": 3331,
        "ran": 690
       }
      },
      "plain": {
       "median": 0.27371081350000004,
       "ratio": 2.4655270147164745,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 2.229166943,
        "ratio": 19.328450940553292,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 5.380757299000001,
        "ratio": 47.320538320699356,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.361481051,
        "ratio": 21.021275717939314,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.6349757095,
        "ratio": 23.45369554807843,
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
       "median": 0.052526832499999995,
       "work": {
        "reused": 4017,
        "ran": 4
       }
      },
      "plain": {
       "median": 0.2087564945,
       "ratio": 4.16707086593786,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.938379338,
        "ratio": 38.39888336289448,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 4.971971221,
        "ratio": 98.48665074116826,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 2.250743558,
        "ratio": 43.78267650386539,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.4420025714999998,
        "ratio": 48.57576563354769,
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
       "median": 0.06826953399999999,
       "work": {
        "reused": 4017,
        "ran": 4
       }
      },
      "plain": {
       "median": 0.19705324950000003,
       "ratio": 2.9153798734428333,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.190990978,
        "ratio": 2.801025427859197,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.7210228525,
        "ratio": 10.813682430991353,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.5449544835,
        "ratio": 7.968254568490519,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.369911316,
        "ratio": 5.354823751181501,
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
       "median": 0.067019984,
       "work": {
        "reused": 4017,
        "ran": 4
       }
      },
      "plain": {
       "median": 0.19647296250000001,
       "ratio": 2.8936833658864884,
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
       "median": 0.038522185,
       "work": {
        "reused": 4021,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.07338950450000001,
        "ratio": 1.9171993860620031,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 4.734281017,
        "ratio": 125.26211069647583,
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
       "median": 0.5513860694999999,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.129181421,
       "ratio": 0.24147041161220562,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.46175167549999996,
        "ratio": 0.8200484951182418,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 3.3751335035,
        "ratio": 5.955288770209954,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.0481939235,
        "ratio": 1.9098213815235674,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 7.6099361955,
        "ratio": 13.770721029343811,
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
       "median": 0.0846564085,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.1361332065,
       "ratio": 1.5990964768049682,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.069610531,
        "ratio": 0.7831978095541732,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.499694956,
        "ratio": 5.796550186020054,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.4493066525,
        "ratio": 5.309514532662467,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.3130284195,
        "ratio": 3.5896529594861217,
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
       "median": 0.102278901,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.07453998049999999,
        "ratio": 0.7219712009708361,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 8.0535994695,
        "ratio": 77.33965233750297,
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
       "median": 0.29302654949999996,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.132837404,
       "ratio": 0.4534501214271525,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.491907961,
        "ratio": 1.6595207342283673,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 3.396383222,
        "ratio": 11.352808667470715,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 1.152356218,
        "ratio": 3.932599858640735,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 1.7798354939999999,
        "ratio": 6.135670202342211,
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
       "median": 0.08807261699999999,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.13462092,
       "ratio": 1.5238090545722203,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.1060286035,
        "ratio": 1.2027387345542995,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.6699139005,
        "ratio": 7.719990234710091,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.449590175,
        "ratio": 5.171466762822757,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.424895625,
        "ratio": 4.846779812332259,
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
       "median": 1.0064679625,
       "work": {
        "reused": 0,
        "ran": 40201
       }
      },
      "plain": {
       "median": 0.9293226265,
       "ratio": 0.912560920818152,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 21.2012223115,
        "ratio": 20.803221865940163,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 50.449287177,
        "ratio": 50.12478115646166,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 27.8145937475,
        "ratio": 27.649772762917287,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 33.660670528,
        "ratio": 33.04546468845742,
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
       "median": 0.125734875,
       "work": {
        "reused": 40201,
        "ran": 0
       }
      },
      "plain": {
       "median": 6.536252674,
       "ratio": 51.243798144710276,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.2416019815,
        "ratio": 1.8853966564253557,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.770839514,
        "ratio": 6.188397891002911,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 7.576587248499999,
        "ratio": 59.68207845356574,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.338620137,
        "ratio": 2.654657374943654,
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
       "median": 0.6202374925,
       "work": {
        "reused": 33046,
        "ran": 7155
       }
      },
      "plain": {
       "median": 6.946204442,
       "ratio": 11.24990816364389,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 22.565917851000002,
        "ratio": 36.770906026488326,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 52.9875948845,
        "ratio": 84.53210124641139,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 29.146141373,
        "ratio": 46.60574297636685,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 26.119347451499998,
        "ratio": 41.99234383140478,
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
       "median": 0.1840455305,
       "work": {
        "reused": 40197,
        "ran": 4
       }
      },
      "plain": {
       "median": 6.529211268999999,
       "ratio": 36.138775949376296,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 21.0173542335,
        "ratio": 119.80379092473714,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 51.1287433595,
        "ratio": 282.1145529824999,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 28.522672344500002,
        "ratio": 156.16293859159902,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 25.0741735995,
        "ratio": 141.37755334879213,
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
       "median": 0.179214181,
       "work": {
        "reused": 40197,
        "ran": 4
       }
      },
      "plain": {
       "median": 6.47303964,
       "ratio": 36.32738729983991,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.3780251005,
        "ratio": 2.144152704487822,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 1.0636835035,
        "ratio": 6.005451417696514,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 8.022302805999999,
        "ratio": 44.87132496744305,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.5042989019999999,
        "ratio": 2.8575279305613117,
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
       "median": 0.1858334635,
       "work": {
        "reused": 40197,
        "ran": 4
       }
      },
      "plain": {
       "median": 6.4962460445,
       "ratio": 35.01464039612319,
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
       "median": 0.2051512625,
       "work": {
        "reused": 40201,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.5104828375,
        "ratio": 2.4931578040177005,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 9.258112986,
        "ratio": 44.58257120110383,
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
       "median": 3.4314577955,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.251310463,
       "ratio": 0.3660436764547102,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 5.0231461815,
        "ratio": 1.463781356568696,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 34.6811638385,
        "ratio": 10.137148217934179,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 18.059567258500003,
        "ratio": 5.2330997757654,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 48.428486512,
        "ratio": 14.038048423525964,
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
       "median": 0.136398361,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.2623202999999998,
       "ratio": 9.383442565942076,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.2397467765,
        "ratio": 1.7901892909551584,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.825176153,
        "ratio": 5.844384594217644,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 8.171285584,
        "ratio": 58.31861548144412,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.5445980655,
        "ratio": 3.8567299425803205,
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
       "median": 0.2610446905,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "rivals": {
       "turbo": {
        "median": 0.570897447,
        "ratio": 2.2284250546555593,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 48.150371522,
        "ratio": 183.28024317379595,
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
       "median": 1.9393639759999999,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.6363702765,
       "ratio": 0.7305339337827275,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 5.606930929,
        "ratio": 2.9288359051583743,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 36.991341635,
        "ratio": 19.039032444809276,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 18.9881985055,
        "ratio": 9.838370933172747,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 23.2934128345,
        "ratio": 11.61939432081609,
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
       "median": 0.146065851,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.4492021445,
       "ratio": 9.85207414061436,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "rivals": {
       "turbo": {
        "median": 0.3047503225,
        "ratio": 2.112372977003596,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 1.140315633,
        "ratio": 7.360913957820239,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 9.502699756,
        "ratio": 65.05606740423222,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.705539832,
        "ratio": 4.880448303463334,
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
  "date": "2026-11-30",
  "commit": "fc3af39",
  "version": "0.18.1",
  "machine": "AMD Ryzen 9 9950X3D, 32 threads, Windows 11",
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
       "median": 0.21061625,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.15822495,
       "ratio": 0.74058316340453,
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
       "median": 0.0887583,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.16462705,
       "ratio": 1.8541975192202227,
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
       "median": 0.19024905,
       "work": {
        "reused": 4336,
        "ran": 691
       }
      },
      "plain": {
       "median": 0.19605460000000002,
       "ratio": 1.0401267453198282,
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
       "median": 0.15377865000000002,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.22565115,
       "ratio": 1.7220775959544126,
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
       "median": 0.19529075,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.29757585,
       "ratio": 1.5325953658724325,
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
       "median": 0.0838216,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.27471145,
       "ratio": 3.2487980799124823,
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
       "median": 0.15386655,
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
       "median": 0.37086205,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.29162105000000005,
       "ratio": 0.7712594673330528,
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
       "median": 0.06910340000000001,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.27333405,
       "ratio": 3.851382277665602,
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
       "median": 0.0915159,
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
       "median": 0.25372700000000004,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.22698165,
       "ratio": 0.9632228970164655,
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
       "median": 0.07433525,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2812185,
       "ratio": 3.694995964425737,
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
       "median": 1.640863,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.66942195,
       "ratio": 0.41543471294584994,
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
       "median": 0.6349157,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 5.626654,
       "ratio": 9.888279618988703,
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
       "median": 1.8606596,
       "work": {
        "reused": 43096,
        "ran": 7156
       }
      },
      "plain": {
       "median": 7.096033,
       "ratio": 3.8931316150127273,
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
       "median": 0.61554335,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 5.5187953499999995,
       "ratio": 8.842471004055508,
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
       "median": 0.5761858,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 5.5209206,
       "ratio": 9.498118205246465,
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
       "median": 0.15241865,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 6.27688275,
       "ratio": 43.352333031267555,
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
       "median": 0.7408215,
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
       "median": 0.6098461500000001,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 1.84280295,
       "ratio": 2.9205841511099733,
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
       "median": 0.17174745,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 1.69909705,
       "ratio": 9.763758181788061,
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
       "median": 0.30142355,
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
       "median": 0.52602745,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 1.87244415,
       "ratio": 3.6109409111573307,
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
       "median": 0.19551065,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 2.02041825,
       "ratio": 11.143945602481487,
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
