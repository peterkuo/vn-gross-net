# LAW-SPEC: Vietnam 2026 Gross-to-Net Salary, Mandatory Insurance & PIT (`vn-gross-net`)

## 1. Metadata & Effective Window
- **App Slug**: `vn-gross-net`
- **Jurisdiction**: Vietnam (VN — General Department of Taxation & VSS)
- **Statute / Scheme**: 2026 Personal Income Tax Reform (Personal Deduction 15.5M VND/mo, Dependent 6.2M VND/mo, 5-Tier Progressive Brackets 5%–35%) & Mandatory Employee Insurance 10.5% (BHXH 8% + BHYT 1.5% + BHTN 1%)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: VND (₫); rounded to nearest integer VND (`round0`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | General Department of Taxation Vietnam (Tổng cục Thuế) | 2026 Personal Income Tax Family Deductions (15.5M VND Personal / 6.2M VND Dependent) & 5-Tier Progressive Schedule | https://www.gdt.gov.vn/ |
| S2 | Vietnam Social Security (BHXH Việt Nam) | Mandatory Employee Insurance Rates (8% BHXH, 1.5% BHYT, 1% BHTN = 10.5%) & Statutory Wage Caps | https://baohiemxahoi.gov.vn/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossMonthlyVnd` | number | `>= 0` | `30000000` | Gross monthly salary in VND. |
| `dependents` | integer | `>= 0` | `0` | Number of registered dependents (`6,200,000` VND/month each in 2026; previously `4,400,000`). |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **Employee Mandatory Insurance (`10.5%`, S2)**: BHXH `8.0%` + BHYT `1.5%` (capped at `20 × statutory base salary`, `46,800,000` VND at `2.34M` base) + BHTN `1.0%` (capped at `20 × regional minimum wage`).
2. **2026 PIT Deductions (S1)**: Personal deduction = **`15,500,000` VND/month** (raised from `11M`); Dependent deduction = **`6,200,000` VND/month** per dependent (raised from `4.4M`).
3. **2026 5-Tier Monthly Progressive PIT Brackets (S1)**:
   - `0 – 10,000,000`: **`5%`** (cum `500,000`)
   - `10,000,001 – 30,000,000`: **`10%`** (cum `2,500,000`)
   - `30,000,001 – 60,000,000`: **`20%`** (cum `8,500,000`)
   - `60,000,001 – 100,000,000`: **`30%`** (cum `20,500,000`)
   - `> 100,000,000`: **`35%`**

### 3.3 Exact Calculation Algorithm
```text
insurance = round0(bhxh + bhyt + bhtn) # 10.5% up to statutory caps
taxable = max(0, grossMonthlyVnd - insurance - 15500000 - dependents * 6200000)
pit = round0(progressiveVnPit2026(taxable))
netMonthlyVnd = grossMonthlyVnd - insurance - pit
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Gross 15M, 0 dep -> Ins 1,575,000 -> Taxable 0 -> PIT 0, Net 13,425,000)**: `grossMonthlyVnd=15000000, dependents=0, insurance=1575000, pit=0, netMonthlyVnd=13425000` (S1, S2).
2. **Case 2 (Gross 30M, 0 dep -> Ins 3,150,000, Taxable 11,350,000 -> PIT 500k + 135k = 635,000, Net 26,215,000)**: `grossMonthlyVnd=30000000, dependents=0, insurance=3150000, taxable=11350000, pit=635000, netMonthlyVnd=26215000` (S1).
3. **Case 3 (Gross 45M, 1 dep -> Ins 4,725,000, Taxable 18,575,000 -> PIT 500k + 857,500 = 1,357,500, Net 38,917,500)**: `grossMonthlyVnd=45000000, dependents=1, insurance=4725000, taxable=18575000, pit=1357500, netMonthlyVnd=38917500` (S1).
4. **Case 4 (Gross 20M, 1 dep -> Ins 2,100,000, Ded 21.7M -> Taxable 0 -> PIT 0, Net 17,900,000)**: `grossMonthlyVnd=20000000, dependents=1, insurance=2100000, pit=0, netMonthlyVnd=17900000` (S1).
5. **Case 5 (Gross 25M, 0 dep -> Ins 2,625,000, Taxable 6,875,000 -> 5% PIT = 343,750, Net 22,031,250)**: `grossMonthlyVnd=25000000, dependents=0, insurance=2625000, taxable=6875000, pit=343750, netMonthlyVnd=22031250` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Vietnam 2026 PIT reform (15.5M/6.2M family deductions, 5-tier 5%-35% brackets) and 10.5% employee insurance across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B15 | `verified-enacted-in-force` | Blind runtime audit of `calc.js` (default 2026H2 policy) matched 15.5M/6.2M deductions, 5-tier 5%-35% PIT, 10.5% insurance, and all 5 spot checks; upgraded to R0-VERIFIED. | S1, S2 |
