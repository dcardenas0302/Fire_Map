# Noam Garibi

## My Risks

### R1: Inherited input code breaks
Now that the toggle will change the numbers in the temperature and wind fields, then there is concern that an empty or bad value gets turned into "NaN" and the page shows "Wildfire Risk: NaN%." This is something we addressed in a previous bug fix that could easily be reopened. 

- Category: Technical 
- P: 0.4
- Impact: 3
- Cost: 2 days
- Exposure: 0.4 x 2 = 0.8

### R2: Rounding makes the two unit systems disagree
Given that 22.4 mph is really 10.01 m/s and not exactly 10 there is concern that the page shows a slightly different risk in F/mph than in C/m/s. Meaning a user gets two answers for the same weather.

- Category: Technical
- P: 0.5
- Impact: 3
- Cost: 1 day
- Exposure: 0.5 x 1 = 0.5

## RMMM for R1 (I own this risk)

- Response: Mitigate
- Mitigation: If a field is empty the toggle leaves it empty instead of converting it. I also make sure the PR4 tests still pass before I open my PR.
- Monitoring: I watch for "NaN%" on the page or a test failing in GitHub Actions.
- Management: If it happens, I undo my toggle change, fix it, and add a test for that case before trying again.
- Status: Closed (trigger never fired, see docs/FINAL/noam_garibi.md)

## AI Disclosure
I used Claude Code to help generate templates for for md files.
