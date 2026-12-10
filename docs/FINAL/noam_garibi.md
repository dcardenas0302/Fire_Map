# Noam Garibi - Team 8

## My Part
I built the unit toggle buttons next to the temperature and wind speed fields. Clicking them switches between °C and °F and between m/s and mph, and the selected unit gets passed into Jacobo's `unitConversion` when the user hits Submit so the risk is always calculated in metric.

Issue: https://github.com/dcardenas0302/Fire_Map/issues/114

I did not do AC3 (converting the number already typed in the field when you switch). The toggle just changes which unit the number is read as and the conversion happens on Submit. Converting the field on every click would round the number each time you switch back and forth. This is overly complicated and it similar functionality led to bugs in the past.

## My Code
- PR: https://github.com/dcardenas0302/Fire_Map/pull/136 

## My Tests
Tests are in [toggle.test.js](../../toggle.test.js).

- **AC1:** "the page has a temperature toggle and a wind speed toggle" checks that the °C and m/s buttons are on the page.
- **AC2:** "switching units changes the temperature and wind labels" clicks both toggles, checks they show °F and mph, then clicks again and checks they go back to °C and m/s.
- **AC4:** "86 °F and 22.4 mph give the same risk as 30 °C and 10 m/s (within 0.5)" submits both and compares the risk.

#### Before
![Test Before](screenshots/noam_garibi_test_before.png)
#### After
![Test After](screenshots/noam_garibi_test_after.png)

## Full Suite
![Full Suite](screenshots/noam_garibi_full_suite.png)


## My Risk
**R1: Inherited input code breaks (NaN%)**

- Trigger fired: No.
- What I did: An empty temperature or wind field is caught by the missing field check before anything gets converted, so it never turns into NaN. If any non number is given an error is thrown as well. I also ran the PR4 tests before and after my change and they all still pass.
- Final status: Closed

## AI Disclosure
Used Claude Code to help write the toggle tests, and draft a template for this md.
