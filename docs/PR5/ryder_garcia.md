Ryder Garcia 
PR5 - Indivudal Risk Assesment 
Risk RG-R01 Incorrect Unit Conversion 

CTC Statement - Given that the inherited Fire_Map risk calcualtor expects metric wind speed inputs, then there is concernt hat incorrect conversion of imperial inputs could produce incorrect wildfire risk percentages and require additional implementation and regression testing. 
Category : Technical 
Probability: 0.6
Ryder Garcia


 PR5 - Individual Risk Assessment

Risk RG-R01 - Input Validation Regression

CTC Statement:** Given that the inherited Fire_Map risk calculator requires valid metric inputs and rejects negative wind speed values, then there is concern that introducing imperial unit conversion could bypass existing input validation and produce misleading wildfire risk percentages.

Category: Technical (Inherited Code)
Probability: 0.6
Impact: 2 - Critical
Cost: 3 days
Exposure: 0.6 × 3 = 1.8 days
Source: risk.js, PR4 Issue #85, PR5 Issues #114 and #115.

Risk Mitigation, Monitoring, and Management (RMMM)

Owner: Ryder Garcia
Response: Mitigate

Mitigation: Preserve existing input validation and ensure converted imperial inputs pass through the same validation process as metric inputs. Add regression tests for negative wind speed in both measurement systems.

**Monitoring: Monitor GitHub Actions and regression test results. The trigger is any negative wind speed input being accepted in either measurement system or an existing input validation test failing.

**Management: Block the affected pull request from merging, identify where validation was bypassed, correct the conversion or validation logic, and rerun the complete regression test suite before requesting another review.

Status: Open

Risk RG-R02 - Feature Integration Delays

CTC Statement:** Given that multiple teammates are responsible for interconnected interface, conversion, testing, and documentation tasks, then there is concern that delayed or incompatible changes could prevent the team from integrating the feature before the December 10 deadline.

Category:** Project
Probability:** 0.4
Impact:** 3 - Marginal
Cost:** 2 days
Exposure:** 0.4 × 2 = 0.8 days
Source:** GitHub Issues #113–116 and previous PR4 merge conflict experience.

Risk Mitigation, Monitoring, and Management (RMMM)

Owner: Ryder Garcia
Response: Mitigate

Mitigation: Coordinate conversion function names and expected inputs with teammates before implementation. Monitor the GitHub project board and keep changes isolated on individual branches.

Monitoring: The trigger is a required feature dependency remaining incomplete by December 7 or a merge conflict blocking integration.

Management: Notify the team, prioritize the blocked dependency, coordinate task reassignment if necessary, and resolve integration conflicts through reviewed pull requests.

Status: Open

AI Disclosure 
I used ChatGPT to intepret the PR5 assingment requirements. 
