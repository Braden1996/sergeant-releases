// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.
window.BENCHMARKS = {
 "rivalNames": {
  "turbo": "Turborepo",
  "nx": "Nx",
  "moon": "Moon",
  "bazel": "Bazel"
 },
 "linux": {
  "date": "2026-12-18",
  "commit": "7739e0d",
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
       "median": 0.052419151,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.039142407500000004,
       "ratio": 0.784824295379169,
       "work": null
      },
      "compiler": {
       "median": 0.07367376049999999,
       "ratio": 1.4110384622799268,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.183174681,
        "ratio": 3.56243033104455,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.7232088175,
        "ratio": 14.011708697757392,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.5353630174999999,
        "ratio": 9.73580801337647,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 1.8264295775,
        "ratio": 35.463726090207444,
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
       "median": 0.0405864045,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.032774165,
       "ratio": 0.7938314070386894,
       "work": null
      },
      "compiler": {
       "median": 0.0847981445,
       "ratio": 2.0222204914532527,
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
       "median": 0.0096219905,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.040795282,
       "ratio": 4.286246678492677,
       "work": null
      },
      "compiler": {
       "median": 0.076257062,
       "ratio": 7.4202330373059535,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0217015525,
        "ratio": 2.2372490063466346,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.202882001,
        "ratio": 20.75330094787766,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.2295424465,
        "ratio": 26.66821020411684,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.092672572,
        "ratio": 10.490397792476749,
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
       "median": 0.021248276,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.03979645800000001,
       "ratio": 1.8696280945089767,
       "work": null
      },
      "compiler": {
       "median": 0.107929902,
       "ratio": 5.439595236585815,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.1902037445,
        "ratio": 8.954244930557305,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.764229394,
        "ratio": 35.80787694908737,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.5322550225,
        "ratio": 23.23439901408313,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3459125325,
        "ratio": 16.920353561461255,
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
       "median": 0.022107974500000002,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.040329693,
       "ratio": 1.8533698663392413,
       "work": null
      },
      "compiler": {
       "median": 0.0991059205,
       "ratio": 4.782937839365457,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.1902291615,
        "ratio": 8.932956209018146,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.763169589,
        "ratio": 34.492529854966854,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.537583649,
        "ratio": 24.333750788783416,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.334571292,
        "ratio": 15.522981558614621,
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
       "median": 0.027793250499999998,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.041359456,
       "ratio": 1.4791959241831212,
       "work": null
      },
      "compiler": {
       "median": 0.1032113865,
       "ratio": 3.7901390098141823,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0662671715,
        "ratio": 2.475844412908249,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.31375572949999997,
        "ratio": 11.330399738356865,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.333252214,
        "ratio": 11.964686813267626,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.145216787,
        "ratio": 5.163049076982073,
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
       "median": 0.0163433215,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.041923191,
       "ratio": 2.4591605919924384,
       "work": null
      },
      "compiler": {
       "median": 0.109708694,
       "ratio": 6.579443888013374,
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
       "median": 0.009739742,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.026699654,
        "ratio": 2.5552616600216806,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 2.5015622125,
        "ratio": 258.0187923554649,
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
       "median": 0.051049530499999995,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.0602473075,
       "ratio": 1.0742687026357491,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0562117385,
        "ratio": 1.1082650680018644,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.577640755,
        "ratio": 11.32576513080309,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.3495852225,
        "ratio": 6.836491497343442,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.1777765295,
        "ratio": 42.44439620490694,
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
       "median": 0.011363719000000001,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.061904491,
       "ratio": 5.215446125486131,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0218398655,
        "ratio": 1.8449966261669557,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.212229436,
        "ratio": 18.029433002048524,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.23094707650000001,
        "ratio": 19.960826164271573,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.11373727750000001,
        "ratio": 9.124915688752253,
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
       "median": 0.014294484,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0276803105,
        "ratio": 1.8151961569164725,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.0012344234999997,
        "ratio": 211.68872394126151,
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
       "median": 0.029539751,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.0558645875,
       "ratio": 2.0033682643070923,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.06435677349999999,
        "ratio": 2.173870258412954,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.6246206725,
        "ratio": 20.855983803074952,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.329800463,
        "ratio": 11.112842887227924,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.305380378,
        "ratio": 10.149514201694064,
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
       "median": 0.011617889499999999,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0570409355,
       "ratio": 4.918227048116869,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.031588692,
        "ratio": 2.7179935897733034,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.269111255,
        "ratio": 23.859990822688523,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.33078951700000003,
        "ratio": 23.368461082683243,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.1300577295,
        "ratio": 10.648929150099079,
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
       "median": 0.4338975885,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.271429928,
       "ratio": 0.6132501254686036,
       "work": null
      },
      "compiler": {
       "median": 0.41243170549999997,
       "ratio": 0.7897183313801394,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 3.1913972225,
        "ratio": 7.262413506992157,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 7.059300886,
        "ratio": 16.135533494143793,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.599147862000001,
        "ratio": 13.055100998123207,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 6.289521546,
        "ratio": 13.913669800158619,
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
       "median": 0.303823275,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.201710548,
       "ratio": 0.642145637605239,
       "work": null
      },
      "compiler": {
       "median": 0.350956196,
       "ratio": 1.1235332010441534,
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
       "median": 0.038154125,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.27782749149999997,
       "ratio": 7.290760732674743,
       "work": null
      },
      "compiler": {
       "median": 0.3267484235,
       "ratio": 8.394501060828224,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0692349315,
        "ratio": 1.779071147767985,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.2871324495,
        "ratio": 7.437877143401225,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 2.569795356,
        "ratio": 67.02678850342198,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.12051000449999999,
        "ratio": 3.22775649258978,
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
       "median": 0.1656503875,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2718421765,
       "ratio": 1.650167770788896,
       "work": null
      },
      "compiler": {
       "median": 0.724428524,
       "ratio": 4.671884667903759,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 3.1592211885,
        "ratio": 19.335149804037176,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 7.1964016625,
        "ratio": 42.48032819443518,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.4971529795,
        "ratio": 33.029643228052024,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 4.0980948470000005,
        "ratio": 25.176524544410846,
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
       "median": 0.160644271,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.28650973449999995,
       "ratio": 1.7011206506739256,
       "work": null
      },
      "compiler": {
       "median": 0.5038288235,
       "ratio": 3.26703272026831,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 3.2918518715,
        "ratio": 20.454492370480345,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 7.176906293,
        "ratio": 44.27221388647584,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.71936009,
        "ratio": 36.533953995889725,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 4.3777347110000004,
        "ratio": 27.32006614957399,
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
       "median": 0.16139597500000002,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2548904755,
       "ratio": 1.5418898052110273,
       "work": null
      },
      "compiler": {
       "median": 0.5848863415,
       "ratio": 3.656525206633546,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.112076725,
        "ratio": 0.7241287442943284,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.40806155499999996,
        "ratio": 2.538931382881392,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 2.6658634995,
        "ratio": 16.497439174187587,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.1908217685,
        "ratio": 1.312401331863632,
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
       "median": 0.069169935,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2563850395,
       "ratio": 3.7460645763721034,
       "work": null
      },
      "compiler": {
       "median": 0.5652011455,
       "ratio": 8.083735369629114,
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
       "median": 0.048159792,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.1120486345,
        "ratio": 2.355781725487524,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.299755783,
        "ratio": 71.98015181615335,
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
       "median": 0.42568195799999997,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.651312789,
       "ratio": 1.6232175013238777,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.47889823,
        "ratio": 1.1801724094959645,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 4.4579131425,
        "ratio": 10.599196353758028,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.0327963360000005,
        "ratio": 9.601671571713437,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 11.5802149865,
        "ratio": 27.307574142954167,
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
       "median": 0.0685270805,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6138011395,
       "ratio": 9.336014366320432,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0762151105,
        "ratio": 1.1687615254693575,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.326185292,
        "ratio": 4.843172687395642,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 2.7228137755,
        "ratio": 40.69461041695817,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.17283181450000001,
        "ratio": 2.3787396443149618,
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
       "median": 0.1726168355,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.2886032805,
        "ratio": 1.2971916554734784,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 13.464643952,
        "ratio": 87.56748332562861,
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
       "median": 0.4742413725,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.6864646320000001,
       "ratio": 1.5877881409625958,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.619431623,
        "ratio": 1.1709413833663065,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 5.0469442595,
        "ratio": 12.65344551192991,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 5.198771232,
        "ratio": 10.383383759931336,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 13.1747317745,
        "ratio": 27.58195552641271,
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
       "median": 0.084493328,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6572125154999999,
       "ratio": 8.044581392528881,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.108007103,
        "ratio": 1.311182913602838,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.39769244150000005,
        "ratio": 5.001167568174787,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 3.2255771735,
        "ratio": 39.18699891347499,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.284563794,
        "ratio": 3.518078002972012,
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
  "date": "2026-12-18",
  "commit": "7739e0d",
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
       "median": 0.056591617999999996,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.0383087105,
       "ratio": 0.6630298978746398,
       "work": null
      },
      "compiler": {
       "median": 0.0753774895,
       "ratio": 1.368404351844546,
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
       "median": 0.0443487835,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.030099612499999998,
       "ratio": 0.6671941103235324,
       "work": null
      },
      "compiler": {
       "median": 0.081641502,
       "ratio": 1.8993643745735276,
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
       "median": 0.008224432,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.035587324000000004,
       "ratio": 4.316068367045667,
       "work": null
      },
      "compiler": {
       "median": 0.0763069595,
       "ratio": 9.410977513926095,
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
       "median": 0.019921948000000002,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0391824085,
       "ratio": 1.9039984810076436,
       "work": null
      },
      "compiler": {
       "median": 0.11531863649999999,
       "ratio": 5.770934149736259,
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
       "median": 0.0196719445,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.039551538,
       "ratio": 2.0244854503638634,
       "work": null
      },
      "compiler": {
       "median": 0.0966560365,
       "ratio": 4.745161227474527,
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
       "median": 0.026440609,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.040601759,
       "ratio": 1.437126128938945,
       "work": null
      },
      "compiler": {
       "median": 0.103193595,
       "ratio": 4.035531678343643,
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
       "median": 0.0151827655,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0407250315,
       "ratio": 2.8814346901287466,
       "work": null
      },
      "compiler": {
       "median": 0.09237836099999999,
       "ratio": 6.068414271336024,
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
       "median": 0.009657595500000001,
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
       "median": 0.0566338475,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.0594644855,
       "ratio": 1.0696670191164483,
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
       "median": 0.0109481735,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0549867025,
       "ratio": 5.0216829316175575,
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
       "median": 0.0130462815,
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
       "median": 0.0269564075,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.0593130885,
       "ratio": 2.112162136360169,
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
       "median": 0.0109508395,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.057449795,
       "ratio": 5.279358991332645,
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
       "median": 0.372695793,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.2271690645,
       "ratio": 0.5696420187816269,
       "work": null
      },
      "compiler": {
       "median": 0.3295480665,
       "ratio": 0.828066774130366,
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
       "median": 0.286202524,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.1625419545,
       "ratio": 0.5678138708831171,
       "work": null
      },
      "compiler": {
       "median": 0.335560159,
       "ratio": 1.1857949332267337,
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
       "median": 0.0287540125,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2176309285,
       "ratio": 7.470618991712101,
       "work": null
      },
      "compiler": {
       "median": 0.3343946035,
       "ratio": 11.44936947680641,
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
       "median": 0.119905066,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.21633137149999998,
       "ratio": 1.8249458273561041,
       "work": null
      },
      "compiler": {
       "median": 0.716065379,
       "ratio": 6.182910215943705,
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
       "median": 0.12199217500000001,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.231194446,
       "ratio": 1.9305856712614768,
       "work": null
      },
      "compiler": {
       "median": 0.472652266,
       "ratio": 3.781981980975011,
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
       "median": 0.12854877450000002,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.214612997,
       "ratio": 1.6954773195003106,
       "work": null
      },
      "compiler": {
       "median": 0.5638952585,
       "ratio": 4.241346428618646,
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
       "median": 0.07620864599999999,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.262499281,
       "ratio": 3.396494840893453,
       "work": null
      },
      "compiler": {
       "median": 0.5774681085,
       "ratio": 7.550966193376326,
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
       "median": 0.0388353,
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
       "median": 0.1774250705,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.6134170205,
       "ratio": 3.4459967692888727,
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
       "median": 0.045695716,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.613991444,
       "ratio": 13.444337893711314,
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
       "median": 0.064085666,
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
       "median": 0.11782287450000001,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.6107951135,
       "ratio": 5.173140400271053,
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
       "median": 0.045905801499999996,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.607201758,
       "ratio": 13.327981580214166,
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
  "date": "2026-12-18",
  "commit": "7739e0d",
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
       "median": 0.20789005,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.2425167,
       "ratio": 1.108065413349294,
       "work": null
      },
      "compiler": {
       "median": 0.2715229,
       "ratio": 1.2748873494867472,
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
       "median": 0.24728895,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.2451914,
       "ratio": 0.9950214850315912,
       "work": null
      },
      "compiler": {
       "median": 0.23836185,
       "ratio": 0.9256821842117366,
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
       "median": 0.05870665,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2433496,
       "ratio": 4.082755407881165,
       "work": null
      },
      "compiler": {
       "median": 0.19959355,
       "ratio": 3.4254320306575736,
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
       "median": 0.11132885000000001,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.24308760000000001,
       "ratio": 2.159721566170562,
       "work": null
      },
      "compiler": {
       "median": 0.3123709,
       "ratio": 2.6381612694671563,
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
       "median": 0.1185437,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.33016449999999997,
       "ratio": 2.428830634552697,
       "work": null
      },
      "compiler": {
       "median": 0.36216590000000004,
       "ratio": 2.8006052764236435,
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
       "median": 0.1350412,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2481646,
       "ratio": 1.9233950958569506,
       "work": null
      },
      "compiler": {
       "median": 0.30513440000000003,
       "ratio": 2.2769209638245673,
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
       "median": 0.1451541,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.2809933,
       "ratio": 1.7656768990918594,
       "work": null
      },
      "compiler": {
       "median": 0.3078023,
       "ratio": 2.026124534060515,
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
       "median": 0.068882,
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
       "median": 0.2808752,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.3026251,
       "ratio": 1.0265035084514162,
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
       "median": 0.0790331,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2934873,
       "ratio": 3.7735457129378704,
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
       "median": 0.08261185,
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
       "median": 0.21487075,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.2683678,
       "ratio": 1.2359710604243621,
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
       "median": 0.0734439,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2652232,
       "ratio": 3.6132921940557425,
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
       "median": 1.3523451,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 1.0315948499999998,
       "ratio": 0.8470798798634995,
       "work": null
      },
      "compiler": {
       "median": 1.7651648,
       "ratio": 1.4184487803366799,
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
       "median": 1.45671305,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.94281405,
       "ratio": 0.6637276513592432,
       "work": null
      },
      "compiler": {
       "median": 1.4483483,
       "ratio": 0.9868829340854613,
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
       "median": 0.19572075,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.8463362999999999,
       "ratio": 4.265123024527552,
       "work": null
      },
      "compiler": {
       "median": 1.1314248500000001,
       "ratio": 5.81565926806469,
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
       "median": 0.393616,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.9696939,
       "ratio": 2.584663885065176,
       "work": null
      },
      "compiler": {
       "median": 2.6579740999999997,
       "ratio": 6.647917951006851,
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
       "median": 0.575585,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 1.3444827,
       "ratio": 2.2961940157921115,
       "work": null
      },
      "compiler": {
       "median": 4.207105,
       "ratio": 7.957091766849369,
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
       "median": 0.38978645,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.8850131,
       "ratio": 2.1765449712379343,
       "work": null
      },
      "compiler": {
       "median": 1.77272115,
       "ratio": 4.547971240082033,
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
       "median": 0.40794745,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.9719215999999999,
       "ratio": 2.2698175270868193,
       "work": null
      },
      "compiler": {
       "median": 1.6807405499999999,
       "ratio": 4.317659253443109,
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
       "median": 0.77471795,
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
       "median": 0.68103345,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 2.3465065000000003,
       "ratio": 3.5079941529406176,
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
       "median": 0.18649844999999998,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 2.1438327499999996,
       "ratio": 11.076930200630194,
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
       "median": 0.85495705,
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
       "median": 0.5858841,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 2.3223262,
       "ratio": 4.0201339076702505,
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
       "median": 0.18961155000000002,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 2.19802625,
       "ratio": 11.645495453523122,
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
