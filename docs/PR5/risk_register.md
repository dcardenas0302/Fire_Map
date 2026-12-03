# Risk Register: Unit Toggle

Impact scale: 1 Catastrophic, 2 Critical, 3 Marginal, 4 Negligible.
Exposure = P x Cost (days). Sorted by exposure, highest first.

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| R1 | Given that the toggle will change the numbers in the temperature and wind fields, then there is concern that an empty or bad value gets turned into "NaN" and the page shows "Wildfire Risk: NaN%" again, the bug we fixed in PR4. | Technical (inherited code) | 0.4 | 3 | 2 | 0.8 | Mitigate | "NaN%" shows on the page or a PR4 test fails in Actions | Noam Garibi | Open |
| R2 | Given that 22.4 mph is really 10.01 m/s and not exactly 10, then there is concern that the page shows a slightly different risk in °F/mph than in °C/m/s, so a user gets two answers for the same weather. | Technical | 0.5 | 3 | 1 | 0.5 | | | | Open |

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| RG-R01 | Given that the inherited Fire_Map risk calculator requires valid metric inputs and rejects negative wind speed values, then there is concern that introducing imperial unit conversion could bypass existing input validation and produce misleading wildfire risk percentages. | Technical (inherited code) | 0.6 | 2 | 3 | 1.8 | Mitigate | Negative wind speed accepted in either measurement system or an existing input validation test fails. | Ryder Garcia | Open |
| RG-R02 | Given that multiple teammates are responsible for interconnected interface, conversion, testing, and documentation tasks, then there is concern that delayed or incompatible changes could prevent the team from integrating the feature before the December 10 deadline. | Project | 0.4 | 3 | 2 | 0.8 | Mitigate | A required feature dependency remains incomplete by December 7 or a merge conflict blocks integration. | Ryder Garcia | Open |

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| LC-R1 | Given that °F and mph values will require extra steps to use for calculations, there is concern that error messages for invalid or nonexistent °F and mph values will no longer display or will not display correctly. | Project | 0.4 | 3 | 2 | 0.8 | Mitigate | The error message mismatches the input error of the user. | Liliana Carrillo | open |
| LC-R2 | Given that edits will be made by multiple teammates to the same code and there are no set work or review times for each person, there is concern that our code may diverge significantly and cause merging problems. | Technical | 0.3 | 2 | 2 | 0.6 | Mitigate | There are errors when merging due to large disparities between codebases. | Liliana Carrillo | open |


| **CUTOFF** | | | | | | | | | | |
