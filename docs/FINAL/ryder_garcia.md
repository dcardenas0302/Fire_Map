Ryder Garcia - Team 8 
1. My Part
   My assgined responsibility was ot update the Fire_Map website introduction and README to support both imperial and metric measurement systems under Issue #116. I also developed automated acceptance and regression tests to verify temperature conversion, equivalent wildfire risk calculations, and the rejection of negative imperial wind speed inputs. These tests help ensure that the new unit toggle satisfies the PR5 acceptance criteria without reintroducing previous input validation bugs.
   https://github.com/dcardenas0302/Fire_Map/issues/116


2. My Code
   https://github.com/dcardenas0302/Fire_Map/pull/122
   https://github.com/dcardenas0302/Fire_Map/pull/132


3. My Tests
 |Test ID | Acceptance Criterion | Description |
 | RG-06  | PR5 Acceptance Criterion 3 | Verify that swithcing from 86 degrees F to metric converts the temperature to 30 degrees C |
 | RG-07  | PR5 Acceptance Criterion 4 | Verify that equivalent imperial and metric weathe rinputs produce the same wildfire risk percentage.|
 | RG-08  | RG-R01 Risk Mitigation     | Verify that negative imperial wind speef is rejected and displays an appropriate error message. |

Before Testing - Red 
The iitial tests failed because the unit toggle had not yet been integrated into the application 


After testing - Green 

4. Full Suite



5. My Risk
   RG-R01 - Input Validation Regression
   Trigger Fired:
   Action Taken : Developed regression test Rg -08 to verify that negative imperial wind speed inputs are rejected and do not produce misleading wildfire risk percentages.
   Final Status :

   RG-R02 - Feature Integration Delays
   Trigger Fired:
   Action Taken: Developed tests on an individual branch and identified the missing feature dependency through GitHub Actions.
   Final Status :


6. Ai Disclosure
   I used ChatGPT to assist with intepreting assingment requirements. 
