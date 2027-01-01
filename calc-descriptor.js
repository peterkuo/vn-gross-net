'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "vn-gross-net",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "VN",
    "jurisdiction": "VN-National",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2026-12-31",
    "authority": "Quốc hội Việt Nam · BHXH Việt Nam",
    "officialUrl": "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/112-vbhn-vpqh.pdf",
    "checkedAt": "2026-12-31",
    "timeZone": "Asia/Ho_Chi_Minh",
    "sources": [
      "112/VBHN-VPQH & NQ 110/2025/UBTVQH15 (2026 15.5M/6.2M deductions & 5-tier 5%-35% PIT)",
      "ND 293/2025/ND-CP (2026 regional minimum wages I-IV: 5.31M/4.73M/4.14M/3.70M)",
      "ND 161/2026/ND-CP (2026H2 BHXH/BHYT ceiling 50.6M VND from 2026-07-01)",
      "ND 73, 74/2024/ND-CP & NQ 954/2020/UBTVQH14 (2025 11M/4.4M, 7-tier PIT, 46.8M cap, regional wages)"
    ],
    "exclusions": [
      "Excludes optional 2% employer trade union fee, non-resident flat tax, special exemptions, and annual PIT finalization"
    ],
    "assumptions": [
      "Resident employees in Vietnam with standard monthly mandatory insurance; each contribution and PIT bracket rounded half-up to nearest integer VND"
    ]
  },
  "ruleSets": [
    {
      "id": "vn-2025",
      "from": "2025-01-01",
      "toExclusive": "2026-01-01",
      "paramsRef": "vn2025"
    },
    {
      "id": "vn-2026h1",
      "from": "2026-01-01",
      "toExclusive": "2026-07-01",
      "paramsRef": "vn2026h1"
    },
    {
      "id": "vn-2026h2",
      "from": "2026-07-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "vn2026h2"
    }
  ],
  "format": {
    "currency": "VND",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "direction",
      "type": "enum",
      "options": [
        "gross-to-net",
        "net-to-gross"
      ],
      "default": "gross-to-net",
      "privacy": "public",
      "required": true
    },
    {
      "id": "salary",
      "type": "money",
      "min": "0",
      "max": "1000000000",
      "allowGrouping": false,
      "default": "30000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "dependents",
      "type": "integer",
      "min": "0",
      "max": "20",
      "allowGrouping": false,
      "default": "0",
      "privacy": "private",
      "required": true
    },
    {
      "id": "region",
      "type": "enum",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "default": "1",
      "privacy": "public",
      "required": true
    },
    {
      "id": "insBaseMode",
      "type": "enum",
      "options": [
        "full",
        "custom"
      ],
      "default": "full",
      "privacy": "public",
      "required": true
    },
    {
      "id": "customInsBase",
      "type": "money",
      "min": "0",
      "max": "1000000000",
      "allowGrouping": false,
      "default": "5500000",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "gross-30m-r1",
      "kind": "synthetic",
      "values": {
        "direction": "gross-to-net",
        "salary": "30000000",
        "dependents": "0",
        "region": "1",
        "insBaseMode": "full",
        "customInsBase": "5500000"
      }
    },
    {
      "id": "net-26215k-r1",
      "kind": "synthetic",
      "values": {
        "direction": "net-to-gross",
        "salary": "26215000",
        "dependents": "0",
        "region": "1",
        "insBaseMode": "full",
        "customInsBase": "5500000"
      }
    }
  ],
  "params": {
    "vn2025": {
      "personal": "11000000",
      "dependent": "4400000",
      "bhxhCap": "46800000",
      "regionalMin": {
        "1": {
          "minWage": "4960000",
          "bhtnCap": "99200000"
        },
        "2": {
          "minWage": "4410000",
          "bhtnCap": "88200000"
        },
        "3": {
          "minWage": "3860000",
          "bhtnCap": "77200000"
        },
        "4": {
          "minWage": "3450000",
          "bhtnCap": "69000000"
        }
      },
      "pitBrackets": [
        {
          "upTo": "5000000",
          "rateNum": "50"
        },
        {
          "upTo": "10000000",
          "rateNum": "100"
        },
        {
          "upTo": "18000000",
          "rateNum": "150"
        },
        {
          "upTo": "32000000",
          "rateNum": "200"
        },
        {
          "upTo": "52000000",
          "rateNum": "250"
        },
        {
          "upTo": "80000000",
          "rateNum": "300"
        },
        {
          "upTo": null,
          "rateNum": "350"
        }
      ],
      "line1Shift": "0",
      "line1Rem": "950",
      "line2Shift": "-250000000",
      "line2Rem": "900",
      "line3Shift": "-750000000",
      "line3Rem": "850",
      "line4Shift": "-1650000000",
      "line4Rem": "800",
      "line5Shift": "-3250000000",
      "line5Rem": "750",
      "line6Shift": "-5850000000",
      "line6Rem": "700",
      "line7Shift": "-9850000000",
      "line7Rem": "650",
      "maxGross": "1000000000",
      "maxDependents": "20"
    },
    "vn2026h1": {
      "personal": "15500000",
      "dependent": "6200000",
      "bhxhCap": "46800000",
      "regionalMin": {
        "1": {
          "minWage": "5310000",
          "bhtnCap": "106200000"
        },
        "2": {
          "minWage": "4730000",
          "bhtnCap": "94600000"
        },
        "3": {
          "minWage": "4140000",
          "bhtnCap": "82800000"
        },
        "4": {
          "minWage": "3700000",
          "bhtnCap": "74000000"
        }
      },
      "pitBrackets": [
        {
          "upTo": "10000000",
          "rateNum": "50"
        },
        {
          "upTo": "30000000",
          "rateNum": "100"
        },
        {
          "upTo": "60000000",
          "rateNum": "200"
        },
        {
          "upTo": "100000000",
          "rateNum": "300"
        },
        {
          "upTo": null,
          "rateNum": "350"
        }
      ],
      "line1Shift": "0",
      "line1Rem": "950",
      "line2Shift": "-500000000",
      "line2Rem": "900",
      "line3Shift": "-3500000000",
      "line3Rem": "800",
      "line4Shift": "-9500000000",
      "line4Rem": "700",
      "line5Shift": "-14500000000",
      "line5Rem": "650",
      "line6Shift": "-14500000000",
      "line6Rem": "650",
      "line7Shift": "-14500000000",
      "line7Rem": "650",
      "maxGross": "1000000000",
      "maxDependents": "20"
    },
    "vn2026h2": {
      "personal": "15500000",
      "dependent": "6200000",
      "bhxhCap": "50600000",
      "regionalMin": {
        "1": {
          "minWage": "5310000",
          "bhtnCap": "106200000"
        },
        "2": {
          "minWage": "4730000",
          "bhtnCap": "94600000"
        },
        "3": {
          "minWage": "4140000",
          "bhtnCap": "82800000"
        },
        "4": {
          "minWage": "3700000",
          "bhtnCap": "74000000"
        }
      },
      "pitBrackets": [
        {
          "upTo": "10000000",
          "rateNum": "50"
        },
        {
          "upTo": "30000000",
          "rateNum": "100"
        },
        {
          "upTo": "60000000",
          "rateNum": "200"
        },
        {
          "upTo": "100000000",
          "rateNum": "300"
        },
        {
          "upTo": null,
          "rateNum": "350"
        }
      ],
      "line1Shift": "0",
      "line1Rem": "950",
      "line2Shift": "-500000000",
      "line2Rem": "900",
      "line3Shift": "-3500000000",
      "line3Rem": "800",
      "line4Shift": "-9500000000",
      "line4Rem": "700",
      "line5Shift": "-14500000000",
      "line5Rem": "650",
      "line6Shift": "-14500000000",
      "line6Rem": "650",
      "line7Shift": "-14500000000",
      "line7Rem": "650",
      "maxGross": "1000000000",
      "maxDependents": "20"
    }
  },
  "nodes": [
    {
      "id": "isNetToGross",
      "op": "logic.eq",
      "args": [
        "$in.direction",
        {
          "literal": "net-to-gross"
        }
      ]
    },
    {
      "id": "isCustomIns",
      "op": "logic.eq",
      "args": [
        "$in.insBaseMode",
        {
          "literal": "custom"
        }
      ]
    },
    {
      "id": "minWage",
      "op": "lookup.exact",
      "args": [
        "$p.regionalMin",
        "$in.region"
      ],
      "field": "minWage"
    },
    {
      "id": "bhtnCap",
      "op": "lookup.exact",
      "args": [
        "$p.regionalMin",
        "$in.region"
      ],
      "field": "bhtnCap"
    },
    {
      "id": "depDed",
      "op": "math.mul",
      "args": [
        "$in.dependents",
        "$p.dependent"
      ]
    },
    {
      "id": "totalDed",
      "op": "math.add",
      "args": [
        "$p.personal",
        "$n.depDed"
      ]
    },
    {
      "id": "customCap1",
      "op": "math.min",
      "args": [
        "$in.customInsBase",
        "$p.bhxhCap"
      ]
    },
    {
      "id": "customCap2",
      "op": "math.min",
      "args": [
        "$in.customInsBase",
        "$n.bhtnCap"
      ]
    },
    {
      "id": "effCap1",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.customCap1",
        "$p.bhxhCap"
      ]
    },
    {
      "id": "effCap2",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.customCap2",
        "$n.bhtnCap"
      ]
    },
    {
      "id": "maxBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.effCap1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "maxBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.effCap1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "maxBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.effCap2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "maxIns12",
      "op": "math.add",
      "args": [
        "$n.maxBhxh",
        "$n.maxBhyt"
      ]
    },
    {
      "id": "maxIns",
      "op": "math.add",
      "args": [
        "$n.maxIns12",
        "$n.maxBhtn"
      ]
    },
    {
      "id": "maxPreTax",
      "op": "math.sub",
      "args": [
        "$p.maxGross",
        "$n.maxIns"
      ]
    },
    {
      "id": "maxTxRaw",
      "op": "math.sub",
      "args": [
        "$n.maxPreTax",
        "$n.totalDed"
      ]
    },
    {
      "id": "maxTx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.maxTxRaw"
      ]
    },
    {
      "id": "maxPit",
      "op": "tier.progressive",
      "args": [
        "$n.maxTx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "maxNet",
      "op": "math.sub",
      "args": [
        "$n.maxPreTax",
        "$n.maxPit"
      ]
    },
    {
      "id": "activeHardMax",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.maxNet",
        "$p.maxGross"
      ]
    },
    {
      "id": "validatedSalary",
      "op": "round.clamp",
      "args": [
        "$in.salary"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$n.activeHardMax",
      "errorField": "salary"
    },
    {
      "id": "fwdCustomBase",
      "op": "math.min",
      "args": [
        "$in.salary",
        "$in.customInsBase"
      ]
    },
    {
      "id": "fwdInsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.fwdCustomBase",
        "$in.salary"
      ]
    },
    {
      "id": "fwdB1",
      "op": "math.min",
      "args": [
        "$n.fwdInsBase",
        "$p.bhxhCap"
      ]
    },
    {
      "id": "fwdB2",
      "op": "math.min",
      "args": [
        "$n.fwdInsBase",
        "$n.bhtnCap"
      ]
    },
    {
      "id": "fwdBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.fwdB1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fwdBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.fwdB1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fwdBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.fwdB2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fwdIns12",
      "op": "math.add",
      "args": [
        "$n.fwdBhxh",
        "$n.fwdBhyt"
      ]
    },
    {
      "id": "fwdIns",
      "op": "math.add",
      "args": [
        "$n.fwdIns12",
        "$n.fwdBhtn"
      ]
    },
    {
      "id": "fwdPreRaw",
      "op": "math.sub",
      "args": [
        "$in.salary",
        "$n.fwdIns"
      ]
    },
    {
      "id": "fwdPre",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.fwdPreRaw"
      ]
    },
    {
      "id": "fwdTxRaw",
      "op": "math.sub",
      "args": [
        "$n.fwdPre",
        "$n.totalDed"
      ]
    },
    {
      "id": "fwdTx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.fwdTxRaw"
      ]
    },
    {
      "id": "fwdPit",
      "op": "tier.progressive",
      "args": [
        "$n.fwdTx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "fwdNetRaw",
      "op": "math.sub",
      "args": [
        "$n.fwdPre",
        "$n.fwdPit"
      ]
    },
    {
      "id": "fwdNet",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.fwdNetRaw"
      ]
    },
    {
      "id": "fwdEmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.fwdB1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fwdEmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.fwdB1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fwdEmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.fwdB2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fwdEmpIns12",
      "op": "math.add",
      "args": [
        "$n.fwdEmpBhxh",
        "$n.fwdEmpBhyt"
      ]
    },
    {
      "id": "fwdEmpIns",
      "op": "math.add",
      "args": [
        "$n.fwdEmpIns12",
        "$n.fwdEmpBhtn"
      ]
    },
    {
      "id": "fwdEmpTotal",
      "op": "math.add",
      "args": [
        "$in.salary",
        "$n.fwdEmpIns"
      ]
    },
    {
      "id": "tMinusDed",
      "op": "math.sub",
      "args": [
        "$in.salary",
        "$n.totalDed"
      ]
    },
    {
      "id": "tMinusDedK",
      "op": "math.mul",
      "args": [
        "$n.tMinusDed",
        {
          "int": "1000"
        }
      ]
    },
    {
      "id": "invNum1",
      "op": "math.add",
      "args": [
        "$n.tMinusDedK",
        "$p.line1Shift"
      ]
    },
    {
      "id": "invTx1",
      "op": "math.divRound",
      "args": [
        "$n.invNum1",
        "$p.line1Rem"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "invNum2",
      "op": "math.add",
      "args": [
        "$n.tMinusDedK",
        "$p.line2Shift"
      ]
    },
    {
      "id": "invTx2",
      "op": "math.divRound",
      "args": [
        "$n.invNum2",
        "$p.line2Rem"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "invNum3",
      "op": "math.add",
      "args": [
        "$n.tMinusDedK",
        "$p.line3Shift"
      ]
    },
    {
      "id": "invTx3",
      "op": "math.divRound",
      "args": [
        "$n.invNum3",
        "$p.line3Rem"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "invNum4",
      "op": "math.add",
      "args": [
        "$n.tMinusDedK",
        "$p.line4Shift"
      ]
    },
    {
      "id": "invTx4",
      "op": "math.divRound",
      "args": [
        "$n.invNum4",
        "$p.line4Rem"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "invNum5",
      "op": "math.add",
      "args": [
        "$n.tMinusDedK",
        "$p.line5Shift"
      ]
    },
    {
      "id": "invTx5",
      "op": "math.divRound",
      "args": [
        "$n.invNum5",
        "$p.line5Rem"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "invNum6",
      "op": "math.add",
      "args": [
        "$n.tMinusDedK",
        "$p.line6Shift"
      ]
    },
    {
      "id": "invTx6",
      "op": "math.divRound",
      "args": [
        "$n.invNum6",
        "$p.line6Rem"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "invNum7",
      "op": "math.add",
      "args": [
        "$n.tMinusDedK",
        "$p.line7Shift"
      ]
    },
    {
      "id": "invTx7",
      "op": "math.divRound",
      "args": [
        "$n.invNum7",
        "$p.line7Rem"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "txMax01",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.invTx1"
      ]
    },
    {
      "id": "txMax23",
      "op": "math.max",
      "args": [
        "$n.invTx2",
        "$n.invTx3"
      ]
    },
    {
      "id": "txMax45",
      "op": "math.max",
      "args": [
        "$n.invTx4",
        "$n.invTx5"
      ]
    },
    {
      "id": "txMax67",
      "op": "math.max",
      "args": [
        "$n.invTx6",
        "$n.invTx7"
      ]
    },
    {
      "id": "txMax0123",
      "op": "math.max",
      "args": [
        "$n.txMax01",
        "$n.txMax23"
      ]
    },
    {
      "id": "txMax4567",
      "op": "math.max",
      "args": [
        "$n.txMax45",
        "$n.txMax67"
      ]
    },
    {
      "id": "txApprox",
      "op": "math.max",
      "args": [
        "$n.txMax0123",
        "$n.txMax4567"
      ]
    },
    {
      "id": "txApproxPos",
      "op": "logic.gt",
      "args": [
        "$n.txApprox",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "preTaxFromTx",
      "op": "math.add",
      "args": [
        "$n.totalDed",
        "$n.txApprox"
      ]
    },
    {
      "id": "preTaxTarget",
      "op": "logic.if",
      "args": [
        "$n.txApproxPos",
        "$n.preTaxFromTx",
        "$in.salary"
      ]
    },
    {
      "id": "cap1Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.effCap1",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cap1AllIns",
      "op": "math.add",
      "args": [
        "$n.maxIns12",
        "$n.cap1Bhtn"
      ]
    },
    {
      "id": "preTax1",
      "op": "math.sub",
      "args": [
        "$n.effCap1",
        "$n.cap1AllIns"
      ]
    },
    {
      "id": "preTax2",
      "op": "math.sub",
      "args": [
        "$n.effCap2",
        "$n.maxIns"
      ]
    },
    {
      "id": "g0Reg1",
      "op": "math.mulDivRound",
      "args": [
        "$n.preTaxTarget",
        {
          "int": "1000"
        },
        {
          "int": "895"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ptPlusCap1",
      "op": "math.add",
      "args": [
        "$n.preTaxTarget",
        "$n.maxIns12"
      ]
    },
    {
      "id": "g0Reg2",
      "op": "math.mulDivRound",
      "args": [
        "$n.ptPlusCap1",
        {
          "int": "1000"
        },
        {
          "int": "990"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "g0Reg3",
      "op": "math.add",
      "args": [
        "$n.preTaxTarget",
        "$n.maxIns"
      ]
    },
    {
      "id": "inReg1",
      "op": "logic.lte",
      "args": [
        "$n.preTaxTarget",
        "$n.preTax1"
      ]
    },
    {
      "id": "inReg2",
      "op": "logic.lte",
      "args": [
        "$n.preTaxTarget",
        "$n.preTax2"
      ]
    },
    {
      "id": "g0Reg23",
      "op": "logic.if",
      "args": [
        "$n.inReg2",
        "$n.g0Reg2",
        "$n.g0Reg3"
      ]
    },
    {
      "id": "g0",
      "op": "logic.if",
      "args": [
        "$n.inReg1",
        "$n.g0Reg1",
        "$n.g0Reg23"
      ]
    },
    {
      "id": "c0Raw",
      "op": "math.add",
      "args": [
        "$n.g0",
        {
          "int": "-4"
        }
      ]
    },
    {
      "id": "c0G",
      "op": "round.clamp",
      "args": [
        "$n.c0Raw"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$p.maxGross"
    },
    {
      "id": "c0CustomBase",
      "op": "math.min",
      "args": [
        "$n.c0G",
        "$in.customInsBase"
      ]
    },
    {
      "id": "c0InsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.c0CustomBase",
        "$n.c0G"
      ]
    },
    {
      "id": "c0B1",
      "op": "math.min",
      "args": [
        "$n.c0G",
        "$n.effCap1"
      ]
    },
    {
      "id": "c0B2",
      "op": "math.min",
      "args": [
        "$n.c0G",
        "$n.effCap2"
      ]
    },
    {
      "id": "c0Bhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0B1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0Bhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0B1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0Ins12",
      "op": "math.add",
      "args": [
        "$n.c0Bhxh",
        "$n.c0Bhyt"
      ]
    },
    {
      "id": "c0Ins",
      "op": "math.add",
      "args": [
        "$n.c0Ins12",
        "$n.c0Bhtn"
      ]
    },
    {
      "id": "c0Pre",
      "op": "math.sub",
      "args": [
        "$n.c0G",
        "$n.c0Ins"
      ]
    },
    {
      "id": "c0TxRaw",
      "op": "math.sub",
      "args": [
        "$n.c0Pre",
        "$n.totalDed"
      ]
    },
    {
      "id": "c0Tx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.c0TxRaw"
      ]
    },
    {
      "id": "c0Pit",
      "op": "tier.progressive",
      "args": [
        "$n.c0Tx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "c0Net",
      "op": "math.sub",
      "args": [
        "$n.c0Pre",
        "$n.c0Pit"
      ]
    },
    {
      "id": "c0Hit",
      "op": "logic.gte",
      "args": [
        "$n.c0Net",
        "$in.salary"
      ]
    },
    {
      "id": "c0EmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0B1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0EmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0B1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0EmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0EmpIns12",
      "op": "math.add",
      "args": [
        "$n.c0EmpBhxh",
        "$n.c0EmpBhyt"
      ]
    },
    {
      "id": "c0EmpIns",
      "op": "math.add",
      "args": [
        "$n.c0EmpIns12",
        "$n.c0EmpBhtn"
      ]
    },
    {
      "id": "c0EmpTotal",
      "op": "math.add",
      "args": [
        "$n.c0G",
        "$n.c0EmpIns"
      ]
    },
    {
      "id": "c1Raw",
      "op": "math.add",
      "args": [
        "$n.g0",
        {
          "int": "-3"
        }
      ]
    },
    {
      "id": "c1G",
      "op": "round.clamp",
      "args": [
        "$n.c1Raw"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$p.maxGross"
    },
    {
      "id": "c1CustomBase",
      "op": "math.min",
      "args": [
        "$n.c1G",
        "$in.customInsBase"
      ]
    },
    {
      "id": "c1InsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.c1CustomBase",
        "$n.c1G"
      ]
    },
    {
      "id": "c1B1",
      "op": "math.min",
      "args": [
        "$n.c1G",
        "$n.effCap1"
      ]
    },
    {
      "id": "c1B2",
      "op": "math.min",
      "args": [
        "$n.c1G",
        "$n.effCap2"
      ]
    },
    {
      "id": "c1Bhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1B1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1Bhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1B1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1Ins12",
      "op": "math.add",
      "args": [
        "$n.c1Bhxh",
        "$n.c1Bhyt"
      ]
    },
    {
      "id": "c1Ins",
      "op": "math.add",
      "args": [
        "$n.c1Ins12",
        "$n.c1Bhtn"
      ]
    },
    {
      "id": "c1Pre",
      "op": "math.sub",
      "args": [
        "$n.c1G",
        "$n.c1Ins"
      ]
    },
    {
      "id": "c1TxRaw",
      "op": "math.sub",
      "args": [
        "$n.c1Pre",
        "$n.totalDed"
      ]
    },
    {
      "id": "c1Tx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.c1TxRaw"
      ]
    },
    {
      "id": "c1Pit",
      "op": "tier.progressive",
      "args": [
        "$n.c1Tx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "c1Net",
      "op": "math.sub",
      "args": [
        "$n.c1Pre",
        "$n.c1Pit"
      ]
    },
    {
      "id": "c1Hit",
      "op": "logic.gte",
      "args": [
        "$n.c1Net",
        "$in.salary"
      ]
    },
    {
      "id": "c1EmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1B1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1EmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1B1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1EmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1EmpIns12",
      "op": "math.add",
      "args": [
        "$n.c1EmpBhxh",
        "$n.c1EmpBhyt"
      ]
    },
    {
      "id": "c1EmpIns",
      "op": "math.add",
      "args": [
        "$n.c1EmpIns12",
        "$n.c1EmpBhtn"
      ]
    },
    {
      "id": "c1EmpTotal",
      "op": "math.add",
      "args": [
        "$n.c1G",
        "$n.c1EmpIns"
      ]
    },
    {
      "id": "c2Raw",
      "op": "math.add",
      "args": [
        "$n.g0",
        {
          "int": "-2"
        }
      ]
    },
    {
      "id": "c2G",
      "op": "round.clamp",
      "args": [
        "$n.c2Raw"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$p.maxGross"
    },
    {
      "id": "c2CustomBase",
      "op": "math.min",
      "args": [
        "$n.c2G",
        "$in.customInsBase"
      ]
    },
    {
      "id": "c2InsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.c2CustomBase",
        "$n.c2G"
      ]
    },
    {
      "id": "c2B1",
      "op": "math.min",
      "args": [
        "$n.c2G",
        "$n.effCap1"
      ]
    },
    {
      "id": "c2B2",
      "op": "math.min",
      "args": [
        "$n.c2G",
        "$n.effCap2"
      ]
    },
    {
      "id": "c2Bhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2B1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2Bhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2B1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2Ins12",
      "op": "math.add",
      "args": [
        "$n.c2Bhxh",
        "$n.c2Bhyt"
      ]
    },
    {
      "id": "c2Ins",
      "op": "math.add",
      "args": [
        "$n.c2Ins12",
        "$n.c2Bhtn"
      ]
    },
    {
      "id": "c2Pre",
      "op": "math.sub",
      "args": [
        "$n.c2G",
        "$n.c2Ins"
      ]
    },
    {
      "id": "c2TxRaw",
      "op": "math.sub",
      "args": [
        "$n.c2Pre",
        "$n.totalDed"
      ]
    },
    {
      "id": "c2Tx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.c2TxRaw"
      ]
    },
    {
      "id": "c2Pit",
      "op": "tier.progressive",
      "args": [
        "$n.c2Tx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "c2Net",
      "op": "math.sub",
      "args": [
        "$n.c2Pre",
        "$n.c2Pit"
      ]
    },
    {
      "id": "c2Hit",
      "op": "logic.gte",
      "args": [
        "$n.c2Net",
        "$in.salary"
      ]
    },
    {
      "id": "c2EmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2B1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2EmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2B1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2EmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2EmpIns12",
      "op": "math.add",
      "args": [
        "$n.c2EmpBhxh",
        "$n.c2EmpBhyt"
      ]
    },
    {
      "id": "c2EmpIns",
      "op": "math.add",
      "args": [
        "$n.c2EmpIns12",
        "$n.c2EmpBhtn"
      ]
    },
    {
      "id": "c2EmpTotal",
      "op": "math.add",
      "args": [
        "$n.c2G",
        "$n.c2EmpIns"
      ]
    },
    {
      "id": "c3Raw",
      "op": "math.add",
      "args": [
        "$n.g0",
        {
          "int": "-1"
        }
      ]
    },
    {
      "id": "c3G",
      "op": "round.clamp",
      "args": [
        "$n.c3Raw"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$p.maxGross"
    },
    {
      "id": "c3CustomBase",
      "op": "math.min",
      "args": [
        "$n.c3G",
        "$in.customInsBase"
      ]
    },
    {
      "id": "c3InsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.c3CustomBase",
        "$n.c3G"
      ]
    },
    {
      "id": "c3B1",
      "op": "math.min",
      "args": [
        "$n.c3G",
        "$n.effCap1"
      ]
    },
    {
      "id": "c3B2",
      "op": "math.min",
      "args": [
        "$n.c3G",
        "$n.effCap2"
      ]
    },
    {
      "id": "c3Bhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3B1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3Bhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3B1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3Ins12",
      "op": "math.add",
      "args": [
        "$n.c3Bhxh",
        "$n.c3Bhyt"
      ]
    },
    {
      "id": "c3Ins",
      "op": "math.add",
      "args": [
        "$n.c3Ins12",
        "$n.c3Bhtn"
      ]
    },
    {
      "id": "c3Pre",
      "op": "math.sub",
      "args": [
        "$n.c3G",
        "$n.c3Ins"
      ]
    },
    {
      "id": "c3TxRaw",
      "op": "math.sub",
      "args": [
        "$n.c3Pre",
        "$n.totalDed"
      ]
    },
    {
      "id": "c3Tx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.c3TxRaw"
      ]
    },
    {
      "id": "c3Pit",
      "op": "tier.progressive",
      "args": [
        "$n.c3Tx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "c3Net",
      "op": "math.sub",
      "args": [
        "$n.c3Pre",
        "$n.c3Pit"
      ]
    },
    {
      "id": "c3Hit",
      "op": "logic.gte",
      "args": [
        "$n.c3Net",
        "$in.salary"
      ]
    },
    {
      "id": "c3EmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3B1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3EmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3B1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3EmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3EmpIns12",
      "op": "math.add",
      "args": [
        "$n.c3EmpBhxh",
        "$n.c3EmpBhyt"
      ]
    },
    {
      "id": "c3EmpIns",
      "op": "math.add",
      "args": [
        "$n.c3EmpIns12",
        "$n.c3EmpBhtn"
      ]
    },
    {
      "id": "c3EmpTotal",
      "op": "math.add",
      "args": [
        "$n.c3G",
        "$n.c3EmpIns"
      ]
    },
    {
      "id": "c4Raw",
      "op": "math.add",
      "args": [
        "$n.g0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4G",
      "op": "round.clamp",
      "args": [
        "$n.c4Raw"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$p.maxGross"
    },
    {
      "id": "c4CustomBase",
      "op": "math.min",
      "args": [
        "$n.c4G",
        "$in.customInsBase"
      ]
    },
    {
      "id": "c4InsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.c4CustomBase",
        "$n.c4G"
      ]
    },
    {
      "id": "c4B1",
      "op": "math.min",
      "args": [
        "$n.c4G",
        "$n.effCap1"
      ]
    },
    {
      "id": "c4B2",
      "op": "math.min",
      "args": [
        "$n.c4G",
        "$n.effCap2"
      ]
    },
    {
      "id": "c4Bhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4B1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4Bhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4B1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4Ins12",
      "op": "math.add",
      "args": [
        "$n.c4Bhxh",
        "$n.c4Bhyt"
      ]
    },
    {
      "id": "c4Ins",
      "op": "math.add",
      "args": [
        "$n.c4Ins12",
        "$n.c4Bhtn"
      ]
    },
    {
      "id": "c4Pre",
      "op": "math.sub",
      "args": [
        "$n.c4G",
        "$n.c4Ins"
      ]
    },
    {
      "id": "c4TxRaw",
      "op": "math.sub",
      "args": [
        "$n.c4Pre",
        "$n.totalDed"
      ]
    },
    {
      "id": "c4Tx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.c4TxRaw"
      ]
    },
    {
      "id": "c4Pit",
      "op": "tier.progressive",
      "args": [
        "$n.c4Tx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "c4Net",
      "op": "math.sub",
      "args": [
        "$n.c4Pre",
        "$n.c4Pit"
      ]
    },
    {
      "id": "c4Hit",
      "op": "logic.gte",
      "args": [
        "$n.c4Net",
        "$in.salary"
      ]
    },
    {
      "id": "c4EmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4B1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4EmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4B1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4EmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4EmpIns12",
      "op": "math.add",
      "args": [
        "$n.c4EmpBhxh",
        "$n.c4EmpBhyt"
      ]
    },
    {
      "id": "c4EmpIns",
      "op": "math.add",
      "args": [
        "$n.c4EmpIns12",
        "$n.c4EmpBhtn"
      ]
    },
    {
      "id": "c4EmpTotal",
      "op": "math.add",
      "args": [
        "$n.c4G",
        "$n.c4EmpIns"
      ]
    },
    {
      "id": "c5Raw",
      "op": "math.add",
      "args": [
        "$n.g0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "c5G",
      "op": "round.clamp",
      "args": [
        "$n.c5Raw"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$p.maxGross"
    },
    {
      "id": "c5CustomBase",
      "op": "math.min",
      "args": [
        "$n.c5G",
        "$in.customInsBase"
      ]
    },
    {
      "id": "c5InsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.c5CustomBase",
        "$n.c5G"
      ]
    },
    {
      "id": "c5B1",
      "op": "math.min",
      "args": [
        "$n.c5G",
        "$n.effCap1"
      ]
    },
    {
      "id": "c5B2",
      "op": "math.min",
      "args": [
        "$n.c5G",
        "$n.effCap2"
      ]
    },
    {
      "id": "c5Bhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5B1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5Bhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5B1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5Ins12",
      "op": "math.add",
      "args": [
        "$n.c5Bhxh",
        "$n.c5Bhyt"
      ]
    },
    {
      "id": "c5Ins",
      "op": "math.add",
      "args": [
        "$n.c5Ins12",
        "$n.c5Bhtn"
      ]
    },
    {
      "id": "c5Pre",
      "op": "math.sub",
      "args": [
        "$n.c5G",
        "$n.c5Ins"
      ]
    },
    {
      "id": "c5TxRaw",
      "op": "math.sub",
      "args": [
        "$n.c5Pre",
        "$n.totalDed"
      ]
    },
    {
      "id": "c5Tx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.c5TxRaw"
      ]
    },
    {
      "id": "c5Pit",
      "op": "tier.progressive",
      "args": [
        "$n.c5Tx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "c5Net",
      "op": "math.sub",
      "args": [
        "$n.c5Pre",
        "$n.c5Pit"
      ]
    },
    {
      "id": "c5Hit",
      "op": "logic.gte",
      "args": [
        "$n.c5Net",
        "$in.salary"
      ]
    },
    {
      "id": "c5EmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5B1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5EmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5B1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5EmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5EmpIns12",
      "op": "math.add",
      "args": [
        "$n.c5EmpBhxh",
        "$n.c5EmpBhyt"
      ]
    },
    {
      "id": "c5EmpIns",
      "op": "math.add",
      "args": [
        "$n.c5EmpIns12",
        "$n.c5EmpBhtn"
      ]
    },
    {
      "id": "c5EmpTotal",
      "op": "math.add",
      "args": [
        "$n.c5G",
        "$n.c5EmpIns"
      ]
    },
    {
      "id": "c6Raw",
      "op": "math.add",
      "args": [
        "$n.g0",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "c6G",
      "op": "round.clamp",
      "args": [
        "$n.c6Raw"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$p.maxGross"
    },
    {
      "id": "c6CustomBase",
      "op": "math.min",
      "args": [
        "$n.c6G",
        "$in.customInsBase"
      ]
    },
    {
      "id": "c6InsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.c6CustomBase",
        "$n.c6G"
      ]
    },
    {
      "id": "c6B1",
      "op": "math.min",
      "args": [
        "$n.c6G",
        "$n.effCap1"
      ]
    },
    {
      "id": "c6B2",
      "op": "math.min",
      "args": [
        "$n.c6G",
        "$n.effCap2"
      ]
    },
    {
      "id": "c6Bhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6B1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6Bhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6B1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6Ins12",
      "op": "math.add",
      "args": [
        "$n.c6Bhxh",
        "$n.c6Bhyt"
      ]
    },
    {
      "id": "c6Ins",
      "op": "math.add",
      "args": [
        "$n.c6Ins12",
        "$n.c6Bhtn"
      ]
    },
    {
      "id": "c6Pre",
      "op": "math.sub",
      "args": [
        "$n.c6G",
        "$n.c6Ins"
      ]
    },
    {
      "id": "c6TxRaw",
      "op": "math.sub",
      "args": [
        "$n.c6Pre",
        "$n.totalDed"
      ]
    },
    {
      "id": "c6Tx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.c6TxRaw"
      ]
    },
    {
      "id": "c6Pit",
      "op": "tier.progressive",
      "args": [
        "$n.c6Tx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "c6Net",
      "op": "math.sub",
      "args": [
        "$n.c6Pre",
        "$n.c6Pit"
      ]
    },
    {
      "id": "c6Hit",
      "op": "logic.gte",
      "args": [
        "$n.c6Net",
        "$in.salary"
      ]
    },
    {
      "id": "c6EmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6B1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6EmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6B1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6EmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6EmpIns12",
      "op": "math.add",
      "args": [
        "$n.c6EmpBhxh",
        "$n.c6EmpBhyt"
      ]
    },
    {
      "id": "c6EmpIns",
      "op": "math.add",
      "args": [
        "$n.c6EmpIns12",
        "$n.c6EmpBhtn"
      ]
    },
    {
      "id": "c6EmpTotal",
      "op": "math.add",
      "args": [
        "$n.c6G",
        "$n.c6EmpIns"
      ]
    },
    {
      "id": "c7Raw",
      "op": "math.add",
      "args": [
        "$n.g0",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "c7G",
      "op": "round.clamp",
      "args": [
        "$n.c7Raw"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$p.maxGross"
    },
    {
      "id": "c7CustomBase",
      "op": "math.min",
      "args": [
        "$n.c7G",
        "$in.customInsBase"
      ]
    },
    {
      "id": "c7InsBase",
      "op": "logic.if",
      "args": [
        "$n.isCustomIns",
        "$n.c7CustomBase",
        "$n.c7G"
      ]
    },
    {
      "id": "c7B1",
      "op": "math.min",
      "args": [
        "$n.c7G",
        "$n.effCap1"
      ]
    },
    {
      "id": "c7B2",
      "op": "math.min",
      "args": [
        "$n.c7G",
        "$n.effCap2"
      ]
    },
    {
      "id": "c7Bhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7B1",
        {
          "int": "80"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7Bhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7B1",
        {
          "int": "15"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7Bhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7Ins12",
      "op": "math.add",
      "args": [
        "$n.c7Bhxh",
        "$n.c7Bhyt"
      ]
    },
    {
      "id": "c7Ins",
      "op": "math.add",
      "args": [
        "$n.c7Ins12",
        "$n.c7Bhtn"
      ]
    },
    {
      "id": "c7Pre",
      "op": "math.sub",
      "args": [
        "$n.c7G",
        "$n.c7Ins"
      ]
    },
    {
      "id": "c7TxRaw",
      "op": "math.sub",
      "args": [
        "$n.c7Pre",
        "$n.totalDed"
      ]
    },
    {
      "id": "c7Tx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.c7TxRaw"
      ]
    },
    {
      "id": "c7Pit",
      "op": "tier.progressive",
      "args": [
        "$n.c7Tx",
        "$p.pitBrackets"
      ],
      "rateDenominator": 1000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "c7Net",
      "op": "math.sub",
      "args": [
        "$n.c7Pre",
        "$n.c7Pit"
      ]
    },
    {
      "id": "c7Hit",
      "op": "logic.gte",
      "args": [
        "$n.c7Net",
        "$in.salary"
      ]
    },
    {
      "id": "c7EmpBhxh",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7B1",
        {
          "int": "175"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7EmpBhyt",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7B1",
        {
          "int": "30"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7EmpBhtn",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7B2",
        {
          "int": "10"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7EmpIns12",
      "op": "math.add",
      "args": [
        "$n.c7EmpBhxh",
        "$n.c7EmpBhyt"
      ]
    },
    {
      "id": "c7EmpIns",
      "op": "math.add",
      "args": [
        "$n.c7EmpIns12",
        "$n.c7EmpBhtn"
      ]
    },
    {
      "id": "c7EmpTotal",
      "op": "math.add",
      "args": [
        "$n.c7G",
        "$n.c7EmpIns"
      ]
    },
    {
      "id": "hitL1_0",
      "op": "logic.or",
      "args": [
        "$n.c0Hit",
        "$n.c1Hit"
      ]
    },
    {
      "id": "hitL1_1",
      "op": "logic.or",
      "args": [
        "$n.c2Hit",
        "$n.c3Hit"
      ]
    },
    {
      "id": "hitL1_2",
      "op": "logic.or",
      "args": [
        "$n.c4Hit",
        "$n.c5Hit"
      ]
    },
    {
      "id": "hitL1_3",
      "op": "logic.or",
      "args": [
        "$n.c6Hit",
        "$n.c7Hit"
      ]
    },
    {
      "id": "hitL2_0",
      "op": "logic.or",
      "args": [
        "$n.hitL1_0",
        "$n.hitL1_1"
      ]
    },
    {
      "id": "hitL2_1",
      "op": "logic.or",
      "args": [
        "$n.hitL1_2",
        "$n.hitL1_3"
      ]
    },
    {
      "id": "isTargetZero",
      "op": "logic.eq",
      "args": [
        "$in.salary",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "p1_G_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0G",
        "$n.c1G"
      ]
    },
    {
      "id": "p1_G_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2G",
        "$n.c3G"
      ]
    },
    {
      "id": "p1_G_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4G",
        "$n.c5G"
      ]
    },
    {
      "id": "p1_G_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6G",
        "$n.c7G"
      ]
    },
    {
      "id": "p2_G_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_G_0",
        "$n.p1_G_1"
      ]
    },
    {
      "id": "p2_G_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_G_2",
        "$n.p1_G_3"
      ]
    },
    {
      "id": "bestG",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_G_0",
        "$n.p2_G_1"
      ]
    },
    {
      "id": "revG",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestG"
      ]
    },
    {
      "id": "gross",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revG",
        "$in.salary"
      ]
    },
    {
      "id": "p1_InsBase_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0InsBase",
        "$n.c1InsBase"
      ]
    },
    {
      "id": "p1_InsBase_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2InsBase",
        "$n.c3InsBase"
      ]
    },
    {
      "id": "p1_InsBase_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4InsBase",
        "$n.c5InsBase"
      ]
    },
    {
      "id": "p1_InsBase_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6InsBase",
        "$n.c7InsBase"
      ]
    },
    {
      "id": "p2_InsBase_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_InsBase_0",
        "$n.p1_InsBase_1"
      ]
    },
    {
      "id": "p2_InsBase_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_InsBase_2",
        "$n.p1_InsBase_3"
      ]
    },
    {
      "id": "bestInsBase",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_InsBase_0",
        "$n.p2_InsBase_1"
      ]
    },
    {
      "id": "revInsBase",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestInsBase"
      ]
    },
    {
      "id": "insBase",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revInsBase",
        "$n.fwdInsBase"
      ]
    },
    {
      "id": "p1_Bhxh_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0Bhxh",
        "$n.c1Bhxh"
      ]
    },
    {
      "id": "p1_Bhxh_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2Bhxh",
        "$n.c3Bhxh"
      ]
    },
    {
      "id": "p1_Bhxh_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4Bhxh",
        "$n.c5Bhxh"
      ]
    },
    {
      "id": "p1_Bhxh_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6Bhxh",
        "$n.c7Bhxh"
      ]
    },
    {
      "id": "p2_Bhxh_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_Bhxh_0",
        "$n.p1_Bhxh_1"
      ]
    },
    {
      "id": "p2_Bhxh_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_Bhxh_2",
        "$n.p1_Bhxh_3"
      ]
    },
    {
      "id": "bestBhxh",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_Bhxh_0",
        "$n.p2_Bhxh_1"
      ]
    },
    {
      "id": "revBhxh",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestBhxh"
      ]
    },
    {
      "id": "bhxh",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revBhxh",
        "$n.fwdBhxh"
      ]
    },
    {
      "id": "p1_Bhyt_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0Bhyt",
        "$n.c1Bhyt"
      ]
    },
    {
      "id": "p1_Bhyt_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2Bhyt",
        "$n.c3Bhyt"
      ]
    },
    {
      "id": "p1_Bhyt_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4Bhyt",
        "$n.c5Bhyt"
      ]
    },
    {
      "id": "p1_Bhyt_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6Bhyt",
        "$n.c7Bhyt"
      ]
    },
    {
      "id": "p2_Bhyt_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_Bhyt_0",
        "$n.p1_Bhyt_1"
      ]
    },
    {
      "id": "p2_Bhyt_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_Bhyt_2",
        "$n.p1_Bhyt_3"
      ]
    },
    {
      "id": "bestBhyt",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_Bhyt_0",
        "$n.p2_Bhyt_1"
      ]
    },
    {
      "id": "revBhyt",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestBhyt"
      ]
    },
    {
      "id": "bhyt",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revBhyt",
        "$n.fwdBhyt"
      ]
    },
    {
      "id": "p1_Bhtn_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0Bhtn",
        "$n.c1Bhtn"
      ]
    },
    {
      "id": "p1_Bhtn_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2Bhtn",
        "$n.c3Bhtn"
      ]
    },
    {
      "id": "p1_Bhtn_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4Bhtn",
        "$n.c5Bhtn"
      ]
    },
    {
      "id": "p1_Bhtn_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6Bhtn",
        "$n.c7Bhtn"
      ]
    },
    {
      "id": "p2_Bhtn_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_Bhtn_0",
        "$n.p1_Bhtn_1"
      ]
    },
    {
      "id": "p2_Bhtn_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_Bhtn_2",
        "$n.p1_Bhtn_3"
      ]
    },
    {
      "id": "bestBhtn",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_Bhtn_0",
        "$n.p2_Bhtn_1"
      ]
    },
    {
      "id": "revBhtn",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestBhtn"
      ]
    },
    {
      "id": "bhtn",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revBhtn",
        "$n.fwdBhtn"
      ]
    },
    {
      "id": "p1_Ins_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0Ins",
        "$n.c1Ins"
      ]
    },
    {
      "id": "p1_Ins_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2Ins",
        "$n.c3Ins"
      ]
    },
    {
      "id": "p1_Ins_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4Ins",
        "$n.c5Ins"
      ]
    },
    {
      "id": "p1_Ins_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6Ins",
        "$n.c7Ins"
      ]
    },
    {
      "id": "p2_Ins_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_Ins_0",
        "$n.p1_Ins_1"
      ]
    },
    {
      "id": "p2_Ins_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_Ins_2",
        "$n.p1_Ins_3"
      ]
    },
    {
      "id": "bestIns",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_Ins_0",
        "$n.p2_Ins_1"
      ]
    },
    {
      "id": "revIns",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestIns"
      ]
    },
    {
      "id": "totalInsurance",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revIns",
        "$n.fwdIns"
      ]
    },
    {
      "id": "p1_Pre_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0Pre",
        "$n.c1Pre"
      ]
    },
    {
      "id": "p1_Pre_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2Pre",
        "$n.c3Pre"
      ]
    },
    {
      "id": "p1_Pre_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4Pre",
        "$n.c5Pre"
      ]
    },
    {
      "id": "p1_Pre_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6Pre",
        "$n.c7Pre"
      ]
    },
    {
      "id": "p2_Pre_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_Pre_0",
        "$n.p1_Pre_1"
      ]
    },
    {
      "id": "p2_Pre_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_Pre_2",
        "$n.p1_Pre_3"
      ]
    },
    {
      "id": "bestPre",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_Pre_0",
        "$n.p2_Pre_1"
      ]
    },
    {
      "id": "revPre",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestPre"
      ]
    },
    {
      "id": "preTaxIncome",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revPre",
        "$n.fwdPre"
      ]
    },
    {
      "id": "p1_Tx_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0Tx",
        "$n.c1Tx"
      ]
    },
    {
      "id": "p1_Tx_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2Tx",
        "$n.c3Tx"
      ]
    },
    {
      "id": "p1_Tx_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4Tx",
        "$n.c5Tx"
      ]
    },
    {
      "id": "p1_Tx_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6Tx",
        "$n.c7Tx"
      ]
    },
    {
      "id": "p2_Tx_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_Tx_0",
        "$n.p1_Tx_1"
      ]
    },
    {
      "id": "p2_Tx_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_Tx_2",
        "$n.p1_Tx_3"
      ]
    },
    {
      "id": "bestTx",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_Tx_0",
        "$n.p2_Tx_1"
      ]
    },
    {
      "id": "revTx",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestTx"
      ]
    },
    {
      "id": "taxableIncome",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revTx",
        "$n.fwdTx"
      ]
    },
    {
      "id": "p1_Pit_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0Pit",
        "$n.c1Pit"
      ]
    },
    {
      "id": "p1_Pit_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2Pit",
        "$n.c3Pit"
      ]
    },
    {
      "id": "p1_Pit_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4Pit",
        "$n.c5Pit"
      ]
    },
    {
      "id": "p1_Pit_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6Pit",
        "$n.c7Pit"
      ]
    },
    {
      "id": "p2_Pit_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_Pit_0",
        "$n.p1_Pit_1"
      ]
    },
    {
      "id": "p2_Pit_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_Pit_2",
        "$n.p1_Pit_3"
      ]
    },
    {
      "id": "bestPit",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_Pit_0",
        "$n.p2_Pit_1"
      ]
    },
    {
      "id": "pit",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.bestPit",
        "$n.fwdPit"
      ]
    },
    {
      "id": "p1_Net_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0Net",
        "$n.c1Net"
      ]
    },
    {
      "id": "p1_Net_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2Net",
        "$n.c3Net"
      ]
    },
    {
      "id": "p1_Net_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4Net",
        "$n.c5Net"
      ]
    },
    {
      "id": "p1_Net_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6Net",
        "$n.c7Net"
      ]
    },
    {
      "id": "p2_Net_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_Net_0",
        "$n.p1_Net_1"
      ]
    },
    {
      "id": "p2_Net_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_Net_2",
        "$n.p1_Net_3"
      ]
    },
    {
      "id": "bestNet",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_Net_0",
        "$n.p2_Net_1"
      ]
    },
    {
      "id": "revNet",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestNet"
      ]
    },
    {
      "id": "net",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revNet",
        "$n.fwdNet"
      ]
    },
    {
      "id": "p1_EmpBhxh_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0EmpBhxh",
        "$n.c1EmpBhxh"
      ]
    },
    {
      "id": "p1_EmpBhxh_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2EmpBhxh",
        "$n.c3EmpBhxh"
      ]
    },
    {
      "id": "p1_EmpBhxh_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4EmpBhxh",
        "$n.c5EmpBhxh"
      ]
    },
    {
      "id": "p1_EmpBhxh_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6EmpBhxh",
        "$n.c7EmpBhxh"
      ]
    },
    {
      "id": "p2_EmpBhxh_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_EmpBhxh_0",
        "$n.p1_EmpBhxh_1"
      ]
    },
    {
      "id": "p2_EmpBhxh_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_EmpBhxh_2",
        "$n.p1_EmpBhxh_3"
      ]
    },
    {
      "id": "bestEmpBhxh",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_EmpBhxh_0",
        "$n.p2_EmpBhxh_1"
      ]
    },
    {
      "id": "revEmpBhxh",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestEmpBhxh"
      ]
    },
    {
      "id": "employerBhxh",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revEmpBhxh",
        "$n.fwdEmpBhxh"
      ]
    },
    {
      "id": "p1_EmpBhyt_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0EmpBhyt",
        "$n.c1EmpBhyt"
      ]
    },
    {
      "id": "p1_EmpBhyt_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2EmpBhyt",
        "$n.c3EmpBhyt"
      ]
    },
    {
      "id": "p1_EmpBhyt_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4EmpBhyt",
        "$n.c5EmpBhyt"
      ]
    },
    {
      "id": "p1_EmpBhyt_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6EmpBhyt",
        "$n.c7EmpBhyt"
      ]
    },
    {
      "id": "p2_EmpBhyt_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_EmpBhyt_0",
        "$n.p1_EmpBhyt_1"
      ]
    },
    {
      "id": "p2_EmpBhyt_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_EmpBhyt_2",
        "$n.p1_EmpBhyt_3"
      ]
    },
    {
      "id": "bestEmpBhyt",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_EmpBhyt_0",
        "$n.p2_EmpBhyt_1"
      ]
    },
    {
      "id": "revEmpBhyt",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestEmpBhyt"
      ]
    },
    {
      "id": "employerBhyt",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revEmpBhyt",
        "$n.fwdEmpBhyt"
      ]
    },
    {
      "id": "p1_EmpBhtn_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0EmpBhtn",
        "$n.c1EmpBhtn"
      ]
    },
    {
      "id": "p1_EmpBhtn_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2EmpBhtn",
        "$n.c3EmpBhtn"
      ]
    },
    {
      "id": "p1_EmpBhtn_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4EmpBhtn",
        "$n.c5EmpBhtn"
      ]
    },
    {
      "id": "p1_EmpBhtn_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6EmpBhtn",
        "$n.c7EmpBhtn"
      ]
    },
    {
      "id": "p2_EmpBhtn_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_EmpBhtn_0",
        "$n.p1_EmpBhtn_1"
      ]
    },
    {
      "id": "p2_EmpBhtn_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_EmpBhtn_2",
        "$n.p1_EmpBhtn_3"
      ]
    },
    {
      "id": "bestEmpBhtn",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_EmpBhtn_0",
        "$n.p2_EmpBhtn_1"
      ]
    },
    {
      "id": "revEmpBhtn",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestEmpBhtn"
      ]
    },
    {
      "id": "employerBhtn",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revEmpBhtn",
        "$n.fwdEmpBhtn"
      ]
    },
    {
      "id": "p1_EmpIns_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0EmpIns",
        "$n.c1EmpIns"
      ]
    },
    {
      "id": "p1_EmpIns_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2EmpIns",
        "$n.c3EmpIns"
      ]
    },
    {
      "id": "p1_EmpIns_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4EmpIns",
        "$n.c5EmpIns"
      ]
    },
    {
      "id": "p1_EmpIns_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6EmpIns",
        "$n.c7EmpIns"
      ]
    },
    {
      "id": "p2_EmpIns_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_EmpIns_0",
        "$n.p1_EmpIns_1"
      ]
    },
    {
      "id": "p2_EmpIns_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_EmpIns_2",
        "$n.p1_EmpIns_3"
      ]
    },
    {
      "id": "bestEmpIns",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_EmpIns_0",
        "$n.p2_EmpIns_1"
      ]
    },
    {
      "id": "revEmpIns",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestEmpIns"
      ]
    },
    {
      "id": "employerInsurance",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revEmpIns",
        "$n.fwdEmpIns"
      ]
    },
    {
      "id": "p1_EmpTotal_0",
      "op": "logic.if",
      "args": [
        "$n.c0Hit",
        "$n.c0EmpTotal",
        "$n.c1EmpTotal"
      ]
    },
    {
      "id": "p1_EmpTotal_1",
      "op": "logic.if",
      "args": [
        "$n.c2Hit",
        "$n.c2EmpTotal",
        "$n.c3EmpTotal"
      ]
    },
    {
      "id": "p1_EmpTotal_2",
      "op": "logic.if",
      "args": [
        "$n.c4Hit",
        "$n.c4EmpTotal",
        "$n.c5EmpTotal"
      ]
    },
    {
      "id": "p1_EmpTotal_3",
      "op": "logic.if",
      "args": [
        "$n.c6Hit",
        "$n.c6EmpTotal",
        "$n.c7EmpTotal"
      ]
    },
    {
      "id": "p2_EmpTotal_0",
      "op": "logic.if",
      "args": [
        "$n.hitL1_0",
        "$n.p1_EmpTotal_0",
        "$n.p1_EmpTotal_1"
      ]
    },
    {
      "id": "p2_EmpTotal_1",
      "op": "logic.if",
      "args": [
        "$n.hitL1_2",
        "$n.p1_EmpTotal_2",
        "$n.p1_EmpTotal_3"
      ]
    },
    {
      "id": "bestEmpTotal",
      "op": "logic.if",
      "args": [
        "$n.hitL2_0",
        "$n.p2_EmpTotal_0",
        "$n.p2_EmpTotal_1"
      ]
    },
    {
      "id": "revEmpTotal",
      "op": "logic.if",
      "args": [
        "$n.isTargetZero",
        {
          "int": "0"
        },
        "$n.bestEmpTotal"
      ]
    },
    {
      "id": "employerTotalCost",
      "op": "logic.if",
      "args": [
        "$n.isNetToGross",
        "$n.revEmpTotal",
        "$n.fwdEmpTotal"
      ]
    }
  ],
  "outputs": [
    {
      "id": "validatedSalary",
      "ref": "$n.validatedSalary",
      "type": "money"
    },
    {
      "id": "gross",
      "ref": "$n.gross",
      "type": "money"
    },
    {
      "id": "net",
      "ref": "$n.net",
      "type": "money"
    },
    {
      "id": "minWage",
      "ref": "$n.minWage",
      "type": "money"
    },
    {
      "id": "bhxhBhyTCap",
      "ref": "$p.bhxhCap",
      "type": "money"
    },
    {
      "id": "bhtnCap",
      "ref": "$n.bhtnCap",
      "type": "money"
    },
    {
      "id": "insBase",
      "ref": "$n.insBase",
      "type": "money"
    },
    {
      "id": "bhxh",
      "ref": "$n.bhxh",
      "type": "money"
    },
    {
      "id": "bhyt",
      "ref": "$n.bhyt",
      "type": "money"
    },
    {
      "id": "bhtn",
      "ref": "$n.bhtn",
      "type": "money"
    },
    {
      "id": "totalInsurance",
      "ref": "$n.totalInsurance",
      "type": "money"
    },
    {
      "id": "preTaxIncome",
      "ref": "$n.preTaxIncome",
      "type": "money"
    },
    {
      "id": "personalDeduction",
      "ref": "$p.personal",
      "type": "money"
    },
    {
      "id": "dependentDeduction",
      "ref": "$n.depDed",
      "type": "money"
    },
    {
      "id": "totalDeduction",
      "ref": "$n.totalDed",
      "type": "money"
    },
    {
      "id": "taxableIncome",
      "ref": "$n.taxableIncome",
      "type": "money"
    },
    {
      "id": "pit",
      "ref": "$n.pit",
      "type": "money"
    },
    {
      "id": "employerBhxh",
      "ref": "$n.employerBhxh",
      "type": "money"
    },
    {
      "id": "employerBhyt",
      "ref": "$n.employerBhyt",
      "type": "money"
    },
    {
      "id": "employerBhtn",
      "ref": "$n.employerBhtn",
      "type": "money"
    },
    {
      "id": "employerInsurance",
      "ref": "$n.employerInsurance",
      "type": "money"
    },
    {
      "id": "employerTotalCost",
      "ref": "$n.employerTotalCost",
      "type": "money"
    },
    {
      "id": "maxNet",
      "ref": "$n.maxNet",
      "type": "money",
      "required": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "net",
          "gross"
        ]
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "input",
      "result",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "VN-GN-2026-CASE1-15M-0DEP",
      "VN-GN-2026-CASE2-30M-0DEP",
      "VN-GN-2026-CASE3-45M-1DEP",
      "VN-GN-2026-CASE4-20M-1DEP",
      "VN-GN-2026-CASE5-25M-0DEP",
      "VN-GN-2026H2-CAP-120M-R1",
      "VN-GN-2026H1-CAP-120M-R1",
      "VN-GN-2025-30M-0DEP",
      "VN-GN-2026H2-REVERSE-30M",
      "VN-GN-2026H2-CUSTOM-INS"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field",
      "inverse"
    ],
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
