# PR5 Team Report

**Team number:** 8

**Names:** Noam Garibi, Jacobo Ramos Gracia, Liliana Carrillo, Ryder Garcia

## 1. Feature Scope

**Feature:** A unit toggle that lets the user enter temperature and wind speed in °F and mph or in °C and m/s.

**Feature Issue:** [#113]

**User story:** As a San Diego resident who checks a US weather app, I want to enter temperature in °F and wind speed in mph, so that I can get my wildfire risk without converting units by hand.

**Acceptance criteria**:
1. The page has a toggle with two options: F / mph and C / m/s.
2. When the user switches units, the temperature and wind labels change to the new units.
3. With 86 entered for temperature and F selected, switching to metric changes the field to 30.
4. 86 F and 22.4 mph give the same risk percentage as 30 C and 10 m/s, with the same humidity and days since rain.
5. All existing tests, including the PR4 regression tests, still pass.

**In Scope**
- A toggle to switch between F/mph and C/m/s
- The temperature and wind labels change with the toggle
- Numbers already typed get converted when the user switches
- F and mph get converted to metric before the risk is calculated (the formula stays the same)
- Tests for the conversions
- Updating the intro text so it doesn't say "metric only"

**Out of Scope** (needs a change request)
- Other units like km/h, knots or Kelvin
- Remembering the user's unit choice after the page reloads
- Changing the risk formula
- Live weather data
- Fixing the old open issues

## 2. Top Risks

Full table: [risk_register.md](risk_register.md).

- **R1, the toggle brings back the "NaN%" bug (exposure 0.8, owner Noam Garibi).** The toggle changes the numbers in the temperature and wind fields. If it converts an empty field, it could turn into "NaN" and the page shows "Wildfire Risk: NaN%" again, a bug we already fixed in PR4. It ranks high because it's fairly likely and could take some time to track down.
- **LC-R1, Incorrect or Missing Error Messages ** There are several types of error messages to inform the user of invalid inputs, and they come from two different code files, so there are several instances where the incorrect error message could be a possibility. This risk ranks high because it is likely to happen, it can be meticulous to check every error message, and it can cause us to falsely identify the error message as a calculation or input problem.

## 3. Change Control

If someone wants to change the feature or add something new to it, they write it down in a GitHub Issue and say what they want and why. They also calculate how many days it would take. The team decides yes or no in the group chat. If it's a yes, we add any new risks to risk_register.md and give the Issue an owner. If it's a no, we close the Issue and say why.

## 4. Board Snapshot

![Board](screenshots/board.png)

## 5. Build Plan

Everything is due by Thu Dec 10. Each piece has its own Issue in Todo.

| Piece | Owner | Issue |
|---|---|---|
| Add a °F/mph and °C/m/s toggle to the page. When the user applies the toggle, the temperature and wind labels change and the numbers already typed are converted to the new units. | Noam Garibi | #114|
| Update our intro text so that it does not say metric only. Change error messages to be displayed before input is converted, after it is converted, or both depending on toggle and calculation changes. Create tests for these risks, or check for error message correctness. | Liliana Carrillo | #128 |
| Add the conversion formula from °F/mph to °C/m/s  | Jacobo Ramos | #114|
