Final Individual Deliverable 
Ryder Garcia - Team 8 
Fire_Map
CS250
Dec 10, 2026 

1. My Part
My assigned responsibility was to update the Fire_Map website introduction and README to support both imperial and metric measurement systems under Issue #116. I also developed automated acceptance and regression tests to verify temperature conversion, equivalent wildfire risk calculations, and the rejection of negative imperial wind speed inputs. During testing, I identified and corrected an additional defect in which switching measurement units changed the displayed unit but did not convert the existing numerical value.

Assigned Issue: https://github.com/dcardenas0302/Fire_Map/issues/116



2. My Code
   - [PR #122 - Unit Documentation](https://github.com/dcardenas0302/Fire_Map/pull/122) — Updated the website introduction and README to document both imperial and metric measurement systems.
- [PR #132 - Unit Toggle Acceptance Tests and Conversion Fixes](https://github.com/dcardenas0302/Fire_Map/pull/132) — Implemented acceptance and regression tests and corrected the automatic temperature and wind speed conversions when switching between measurement systems.

Both pull requests were successfully merged into main.



3. My Tests
| Test ID | Acceptance Criterion | Description | Final Result |
|---|---|---|---|
| RG-06 | PR5 Acceptance Criterion 3 | Verify that switching from 86°F to metric converts the temperature to 30°C. | PASS |
| RG-07 | PR5 Acceptance Criterion 4 | Verify that equivalent imperial and metric weather inputs produce the same wildfire risk percentage. | PASS |
| RG-08 | RG-R01 Risk Mitigation | Verify that negative imperial wind speed is rejected and displays an appropriate error message. | PASS |

Before Testing - Red 
The intitial acceptance tests failed because the unit toggle had not yet been integrated into my branch. The tests also intially expected a dropdown selector ratehr than the temperature and wind speed toggle buttons implmented by the team. 
![Before testing](screenshots/ryder_garcia_test_before.png)
After integrating the latest changes from main and updating the tests to use the correct toggle buttons, RG-07 and RG-08 passed. However RG-06 continued to fail because swithchin from F to C changed the unit label but didn't convert the existing temp valye from 86 to 30. 
![Additional before testing](screenshots/ryder_garcia_test_before2.png)

After testing - Green 
I corrected the temp and wind speef toggle handles to automatically convert exisitng numerical values when switching betwen imperialk and metric measurement systems. I also updated the acceptance tests to work with the team's toggle buttons and conversion functions. 
![After testing](screenshots/ryder_garcia_test_after.png)
![Additional after testing](screenshots/ryder_garcia_test_after2.png)
![Final passing tests](screenshots/ryder_garcia_test_after3.png)
Test File: [ryder_unit_toggle.test.js](../../tests/ryder_unit_toggle.test.js)

4. Full Suite
After PR#132 was successfully emrged into main on Dec 9, 2026, the full regression test suite was automatically executed through GitHub Actions. 
| Test Suite | Result |
|---|---|
| tests/risk.test.js | PASS |
| toggle.test.js | PASS |
| tests/ryder_unit_toggle.test.js | PASS |
| userinput.test.js | PASS |

- Test Suites: 4 passed, 4 total
- Tests: 27 passed, 27 total
- Failed Tests: 0
- Success Rate: 100%
- Branch: main
- Merge Commit: 47a7920
- Execution Time: 0.95 seconds

  ![Full regression suite](screenshots/ryder_garcia_full_suite.png)
  

All 27 tests passed, including the exisitng regression tests and the newly implemented unit toggle acceptance tests. No failing tests remained after the merge. 
https://github.com/dcardenas0302/Fire_Map/actions/runs/48466178107/job/148878666450\
screenshots/ryder_garcia_full_suite.png


5. My Risk
   RG-R01 - Input Validation Regression
   Trigger Fired:** No.

   There was no confirmed instance of negative imperial wind speed bypassing the existing input    validation or producing a misleading wildfire risk percentage.

   **Action Taken:** Developed regression test RG-08 to verify that negative imperial wind speed    inputs are rejected and display an appropriate error message. The test passed after feature      integration, and all existing regression tests continued to pass after PR #132 was merged        into main

   **Final Status:** Closed.
   
   RG-R02 - Feature Integration Delays
   Trigger Fired: Yes.

   The unit toggle dependency remained incomplete by the December 7 trigger date. This resulted     in failing acceptance tests and delayed the integration of my individual contributions.

   Action Taken: Developed tests on an individual branch, identified the missing feature            dependency through GitHub Actions, integrated the latest changes from main, updated the tests    to match the team's implementation, and corrected the automatic unit conversion defect. PR       #132 was successfully merged into main on December 9, 2026, and all 27 regression tests          passed.

   Final Status: Became an issue.

   Shared Risk Register: [Risk Register](../PR5/risk_register.md)
   

7. Ai Disclosure
   I used ChatGPT to assist with intepreting assingment requirements, learning how to use GitHub and GitHub Actions, and also interpret and analyze inherited code. 
