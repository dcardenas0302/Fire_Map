# Risk Register: Unit Toggle

Impact scale: 1 Catastrophic, 2 Critical, 3 Marginal, 4 Negligible.
Exposure = P x Cost (days). Sorted by exposure, highest first.

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| R1 | Given that the toggle will change the numbers in the temperature and wind fields, then there is concern that an empty or bad value gets turned into "NaN" and the page shows "Wildfire Risk: NaN%" again, the bug we fixed in PR4. | Technical (inherited code) | 0.4 | 3 | 2 | 0.8 | Mitigate | "NaN%" shows on the page or a PR4 test fails in Actions | Noam Garibi | Open |
| R2 | Given that 22.4 mph is really 10.01 m/s and not exactly 10, then there is concern that the page shows a slightly different risk in °F/mph than in °C/m/s, so a user gets two answers for the same weather. | Technical | 0.5 | 3 | 1 | 0.5 | | | | Open |

| RG-R01| Input Validation regression | Technical| 0.6 | 2 | Cost 3 days | 1.8 days | Mitigate | Negative wind accepted or validation tests fails| Ryder Garcia | Open |
| R1 | NaN Regression | Category | 0.4 | 3 | Cost 2 days | 0.8 | 0.8 | Trigger | Noam Garibi | Open |
| RG-R02 | Feature integration delays | Project | 0.4 | 3 | Cost 2 days | 0.8 | Mitigate | Dependancy incomplete by Dec 7 or blocking merge conflict | Ryder Garcia | Open |
| R2 | Conversion rounding inconsistency | Category | 0.5 | 3 | Cost 1 days | 0.5 | Response | Trigger | Unassigned | Open |

| **CUTOFF** | | | | | | | | | | |
