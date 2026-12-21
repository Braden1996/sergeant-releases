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
  "commit": "3e6889c",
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
       "median": 0.05527944,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.046060870000000004,
       "ratio": 0.7842287129558273,
       "work": null
      },
      "compiler": {
       "median": 0.1015004155,
       "ratio": 1.796530624281198,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.21489508000000002,
        "ratio": 4.089187728744603,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.933943388,
        "ratio": 16.75801524146501,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.44873843150000003,
        "ratio": 8.356127884492487,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.064671803,
        "ratio": 39.31537776192383,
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
       "median": 0.047405907,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.0403553845,
       "ratio": 0.8912310464372828,
       "work": null
      },
      "compiler": {
       "median": 0.090904767,
       "ratio": 1.914874903560111,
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
       "median": 0.0092842585,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.050494861,
       "ratio": 6.981319929461007,
       "work": null
      },
      "compiler": {
       "median": 0.0870538245,
       "ratio": 10.411243184742135,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0234050545,
        "ratio": 2.7746937312403843,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.25087412,
        "ratio": 27.318639949745407,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.3326065675,
        "ratio": 31.694338528600742,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1230999695,
        "ratio": 12.301987439553674,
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
       "median": 0.020584332,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.043784384499999995,
       "ratio": 2.1841893341050214,
       "work": null
      },
      "compiler": {
       "median": 0.109447179,
       "ratio": 5.416527087061805,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.19476579500000002,
        "ratio": 9.549592609407092,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.794762078,
        "ratio": 38.228040466097724,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.43422554700000005,
        "ratio": 20.994128622647168,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.3362107775,
        "ratio": 16.677151834139423,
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
       "median": 0.020469163999999998,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0413532085,
       "ratio": 2.026919763738978,
       "work": null
      },
      "compiler": {
       "median": 0.101389227,
       "ratio": 5.122603577233265,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.19234487,
        "ratio": 9.314349157875657,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.801231469,
        "ratio": 39.160075718359195,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.43486707599999996,
        "ratio": 21.34162332536204,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.336027046,
        "ratio": 17.12337368619699,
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
       "median": 0.0271638285,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0395912505,
       "ratio": 1.468924421651618,
       "work": null
      },
      "compiler": {
       "median": 0.10422044899999999,
       "ratio": 3.9609705478944757,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.0664944505,
        "ratio": 2.511467374688103,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.3190654235,
        "ratio": 12.22361589426237,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.3342937545,
        "ratio": 11.563105259086823,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.14440041450000002,
        "ratio": 5.456214551795345,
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
       "median": 0.0143717155,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.041158769,
       "ratio": 2.9458427219472814,
       "work": null
      },
      "compiler": {
       "median": 0.108414104,
       "ratio": 7.407080995203513,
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
       "median": 0.0085070395,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0259529805,
        "ratio": 3.0615519157312994,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.208999404,
        "ratio": 388.5269888058432,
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
       "median": 0.050652016499999994,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.059905655,
       "ratio": 1.1771746129056602,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0602879225,
        "ratio": 1.1621813608250506,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.593985701,
        "ratio": 11.586464886645103,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.332630231,
        "ratio": 6.561739805875687,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 2.207361079,
        "ratio": 43.73553681356553,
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
       "median": 0.0105765655,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0624199845,
       "ratio": 5.731272310971515,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.022154643,
        "ratio": 2.350880537806136,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.208843466,
        "ratio": 20.807898540624144,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "moon": {
        "median": 0.2823138345,
        "ratio": 26.705642503694357,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1114874745,
        "ratio": 11.380570946298834,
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
       "median": 0.012487172,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.026790241,
        "ratio": 2.1665590847476324,
        "work": {
         "reused": 25,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 3.760499673,
        "ratio": 302.72402069717276,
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
       "median": 0.0303822845,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.0636554165,
       "ratio": 2.1098440631246547,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.06431907,
        "ratio": 2.0982482458551153,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "nx": {
        "median": 0.69834508,
        "ratio": 23.50925253232937,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "moon": {
        "median": 0.3351313285,
        "ratio": 11.019175404828497,
        "work": {
         "reused": 0,
         "ran": 25
        }
       },
       "bazel": {
        "median": 0.338626808,
        "ratio": 11.61084075424062,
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
       "median": 0.009095506,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0616435585,
       "ratio": 6.709072738267888,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0312660455,
        "ratio": 3.3897109869659414,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.2840702935,
        "ratio": 31.457485532589946,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "moon": {
        "median": 0.22783525799999998,
        "ratio": 25.471299653833167,
        "work": {
         "reused": 24,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.14096851900000001,
        "ratio": 15.43578494333111,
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
       "median": 0.32399103799999995,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.214958096,
       "ratio": 0.6410114717590678,
       "work": null
      },
      "compiler": {
       "median": 0.3719709715,
       "ratio": 1.180313124841498,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.8008967765,
        "ratio": 5.537115028093416,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 5.9017750895,
        "ratio": 18.084664973389586,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.627034714500001,
        "ratio": 14.262536371663032,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 5.490016596,
        "ratio": 17.727696583758565,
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
       "median": 0.2468956485,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.143952155,
       "ratio": 0.5926427265433785,
       "work": null
      },
      "compiler": {
       "median": 0.3356528665,
       "ratio": 1.3618487675573359,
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
       "median": 0.025852167,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2004144865,
       "ratio": 7.838323580873052,
       "work": null
      },
      "compiler": {
       "median": 0.354492288,
       "ratio": 12.140179076953942,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.053362645,
        "ratio": 2.0726939795137715,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.3058538035,
        "ratio": 11.831449480259948,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 2.355138067,
        "ratio": 91.16135603507456,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.122614274,
        "ratio": 4.9550353147940776,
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
       "median": 0.140759286,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.199575268,
       "ratio": 1.4120175434796491,
       "work": null
      },
      "compiler": {
       "median": 0.784418716,
       "ratio": 5.5722312316183285,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.6857770754999999,
        "ratio": 12.078650445549094,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 6.324644511,
        "ratio": 44.79105960969153,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.6380322839999994,
        "ratio": 32.89900402815726,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 3.6424790525,
        "ratio": 24.981969226001425,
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
       "median": 0.1347569425,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.20247305300000001,
       "ratio": 1.4694934847311893,
       "work": null
      },
      "compiler": {
       "median": 0.5548836725,
       "ratio": 4.0445533294739455,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 1.691531059,
        "ratio": 12.56037394396865,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 6.3089676735,
        "ratio": 46.46692353500966,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.635316443500001,
        "ratio": 34.668295118647066,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 3.638709676,
        "ratio": 26.644363912426364,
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
       "median": 0.12487884199999999,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.1888030525,
       "ratio": 1.4888823580649522,
       "work": null
      },
      "compiler": {
       "median": 0.6257171865,
       "ratio": 4.995155194778955,
       "work": null
      },
      "rivals": {
       "turbo": {
        "median": 0.1059951555,
        "ratio": 0.7995481734475922,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.41918893999999995,
        "ratio": 3.307111055385408,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 2.350241902,
        "ratio": 18.596634170314918,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.1859666225,
        "ratio": 1.494380896481705,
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
       "median": 0.077249621,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.193754279,
       "ratio": 2.4735018107725724,
       "work": null
      },
      "compiler": {
       "median": 0.605790404,
       "ratio": 7.824039910358915,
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
       "median": 0.036660943,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0830305655,
        "ratio": 2.234486358949079,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 4.137553542,
        "ratio": 112.90683813755882,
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
       "median": 0.229787046,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.6318085255,
       "ratio": 2.768596019912002,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.41233570799999997,
        "ratio": 1.8492322335051714,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 4.5934997595,
        "ratio": 19.826250544782283,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 3.4749977320000003,
        "ratio": 15.303666068010081,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 10.9859154325,
        "ratio": 47.80199313194581,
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
       "median": 0.047248216999999995,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.634363606,
       "ratio": 13.522513555903902,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.056444182,
        "ratio": 1.1822849986403003,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": {
        "median": 0.3635424355,
        "ratio": 6.969854722600986,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "moon": {
        "median": 2.4452358485000003,
        "ratio": 51.104305449992054,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "bazel": {
        "median": 0.1889265125,
        "ratio": 3.3868643532313394,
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
       "median": 0.07908503950000001,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": null,
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.1090150885,
        "ratio": 1.3172321213705345,
        "work": {
         "reused": 250,
         "ran": 0
        }
       },
       "nx": null,
       "moon": null,
       "bazel": {
        "median": 11.879316406000001,
        "ratio": 143.95282021539208,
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
       "median": 0.2142070555,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.7244862595,
       "ratio": 3.651604409745,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.48256961,
        "ratio": 2.6437285016361143,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "nx": {
        "median": 5.567548654,
        "ratio": 27.144018950369798,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "moon": {
        "median": 4.696198764,
        "ratio": 22.938669836521697,
        "work": {
         "reused": 0,
         "ran": 250
        }
       },
       "bazel": {
        "median": 9.4898884295,
        "ratio": 43.350232293286844,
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
       "median": 0.0524186425,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.6545817549999999,
       "ratio": 12.605716721389623,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "compiler": null,
      "rivals": {
       "turbo": {
        "median": 0.0704973075,
        "ratio": 1.3454065949169025,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "nx": {
        "median": 0.4451275455,
        "ratio": 8.456482662877882,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "moon": {
        "median": 2.963342169,
        "ratio": 56.25138248829969,
        "work": {
         "reused": 249,
         "ran": 1
        }
       },
       "bazel": {
        "median": 0.354794958,
        "ratio": 6.5006655112229,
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
  "commit": "3e6889c",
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
       "median": 0.084186999,
       "work": {
        "reused": 0,
        "ran": 5027
       }
      },
      "plain": {
       "median": 0.067154751,
       "ratio": 0.7159391898273674,
       "work": null
      },
      "compiler": {
       "median": 0.1335241795,
       "ratio": 1.457142389637558,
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
       "median": 0.052002546499999996,
       "work": {
        "reused": 0,
        "ran": 1005
       }
      },
      "plain": {
       "median": 0.0418869865,
       "ratio": 0.8415410880366535,
       "work": null
      },
      "compiler": {
       "median": 0.09137585649999999,
       "ratio": 1.8599616196644628,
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
       "median": 0.010569503000000001,
       "work": {
        "reused": 5027,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0773518115,
       "ratio": 5.403843163206901,
       "work": null
      },
      "compiler": {
       "median": 0.149025513,
       "ratio": 12.458886776369123,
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
       "median": 0.0237170585,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0535091895,
       "ratio": 2.2567422755265856,
       "work": null
      },
      "compiler": {
       "median": 0.128952145,
       "ratio": 6.039236844444924,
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
       "median": 0.0270769525,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.072063456,
       "ratio": 2.580968421494545,
       "work": null
      },
      "compiler": {
       "median": 0.1265607615,
       "ratio": 4.943744392720688,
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
       "median": 0.035838705,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.062533382,
       "ratio": 1.7378722796785082,
       "work": null
      },
      "compiler": {
       "median": 0.159741976,
       "ratio": 3.399399797135591,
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
       "median": 0.022494647,
       "work": {
        "reused": 5022,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.0791824795,
       "ratio": 2.9946770003659924,
       "work": null
      },
      "compiler": {
       "median": 0.150567574,
       "ratio": 6.525080210873903,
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
       "median": 0.013401579,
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
       "median": 0.065975195,
       "work": {
        "reused": 0,
        "ran": 200
       }
      },
      "plain": {
       "median": 0.108430125,
       "ratio": 1.419680621657868,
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
       "median": 0.0142602975,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.079554776,
       "ratio": 6.265786312517757,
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
       "median": 0.014982202,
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
       "median": 0.028694535,
       "work": {
        "reused": 142,
        "ran": 58
       }
      },
      "plain": {
       "median": 0.062486069,
       "ratio": 2.2148242563309037,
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
       "median": 0.0101318105,
       "work": {
        "reused": 200,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.0647077835,
       "ratio": 6.558536939504501,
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
       "median": 0.5793838495000001,
       "work": {
        "reused": 0,
        "ran": 50252
       }
      },
      "plain": {
       "median": 0.30098581150000003,
       "ratio": 0.6034498661930952,
       "work": null
      },
      "compiler": {
       "median": 0.652154106,
       "ratio": 1.052300785237844,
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
       "median": 0.34201585,
       "work": {
        "reused": 0,
        "ran": 10050
       }
      },
      "plain": {
       "median": 0.26701735849999997,
       "ratio": 0.700187412950013,
       "work": null
      },
      "compiler": {
       "median": 0.611988432,
       "ratio": 1.7297969261710835,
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
       "median": 0.0343060195,
       "work": {
        "reused": 50252,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.2969357625,
       "ratio": 9.249131723395747,
       "work": null
      },
      "compiler": {
       "median": 0.5805865100000001,
       "ratio": 16.359947333798022,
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
       "median": 0.164273739,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.28431546350000003,
       "ratio": 1.4758281291188857,
       "work": null
      },
      "compiler": {
       "median": 1.162027259,
       "ratio": 7.039950641326587,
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
       "median": 0.168661001,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.3411209645,
       "ratio": 1.9727020876216048,
       "work": null
      },
      "compiler": {
       "median": 0.788753406,
       "ratio": 4.191214586498824,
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
       "median": 0.1630995795,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.318834445,
       "ratio": 1.880618774965287,
       "work": null
      },
      "compiler": {
       "median": 0.7814245045,
       "ratio": 4.382876467047008,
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
       "median": 0.0966245245,
       "work": {
        "reused": 50247,
        "ran": 5
       }
      },
      "plain": {
       "median": 0.27120695100000003,
       "ratio": 2.9706673234670173,
       "work": null
      },
      "compiler": {
       "median": 0.739074471,
       "ratio": 7.802218007434377,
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
       "median": 0.035644140000000005,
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
       "median": 0.17717802100000002,
       "work": {
        "reused": 0,
        "ran": 2000
       }
      },
      "plain": {
       "median": 0.7222390795,
       "ratio": 4.067592711528237,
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
       "median": 0.0437665925,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.701740102,
       "ratio": 15.777614353971172,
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
       "median": 0.0690225645,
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
       "median": 0.137139869,
       "work": {
        "reused": 1315,
        "ran": 685
       }
      },
      "plain": {
       "median": 0.7063360329999999,
       "ratio": 5.261094214062695,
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
       "median": 0.047509929000000006,
       "work": {
        "reused": 2000,
        "ran": 0
       }
      },
      "plain": {
       "median": 0.702989305,
       "ratio": 14.10738295646384,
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
