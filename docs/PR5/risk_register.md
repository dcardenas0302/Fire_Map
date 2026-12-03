# Risk Register: Unit Toggle

Impact scale: 1 Catastrophic, 2 Critical, 3 Marginal, 4 Negligible.
Exposure = P x Cost (days). Sorted by exposure, highest first.

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| RG-R01 | Given that the inherited Fire_Map risk calculator requires valid metric inputs and rejects negative wind speed values, then there is concern that introducing imperial unit conversion could bypass existing input validation and produce misleading wildfire risk percentages. | Technical (inherited code) | 0.6 | 2 | 3 | 1.8 | Mitigate | Negative wind speed is accepted or an input validation test fails. | Ryder Garcia | Open |
| JR-01 | Given that the new unit toggle allows users to enter imperial values while the wildfire-risk formula expects °C and m/s, then there is concern that imperial inputs could be passed directly into the calculation without conversion, producing misleading risk estimates. | Technical | 0.4 | 1 | 2 | 0.8 | Mitigate | Equivalent metric and imperial inputs produce different results because conversion was skipped. | Jacobo Ramos | Open |
| RG-R02 | Given that multiple teammates are responsible for interconnected interface, conversion, testing, and documentation tasks, then there is concern that delayed or incompatible changes could prevent integration before December 10. | Project | 0.4 | 3 | 2 | 0.8 | Mitigate | A dependency remains incomplete by December 7 or a merge conflict blocks integration. | Ryder Garcia | Open |
| R1 | Given that the toggle changes values in the temperature and wind fields, then there is concern that empty or invalid inputs could become NaN and cause the webpage to display an invalid risk result. | Technical (inherited code) | 0.4 | 3 | 2 | 0.8 | Mitigate | NaN% appears or a PR4 regression test fails. | Noam Garibi | Open |
| **CUTOFF** | | | | | | | | | | |
| R2 | Given that imperial-to-metric conversions involve rounding, then there is concern that equivalent weather conditions could produce slightly different risk percentages. | Technical | 0.5 | 3 | 1 | 0.5 | TBD | Equivalent inputs produce different results beyond the accepted rounding tolerance. | Unassigned | Open |
| JR-02 | Given that the unit toggle converts temperature and wind speed from imperial to metric, then there is concern that incorrect conversion formulas or repeated conversions could produce inaccurate values and misleading risk estimates. | Technical | 0.2 | 2 | 1 | 0.2 | Mitigate | Incorrect or repeated conversion detected. | Jacobo Ramos | Open |
