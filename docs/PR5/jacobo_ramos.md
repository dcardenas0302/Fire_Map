# Jacobo Ramos

## My Risks

### JR-01: Incorrect Risk estimation
Given that the new unit toggle allows the user to switch values while the wildfire risk formula expects C and m/s there's the concern that the imperial inputs would be passed directly without conversion.

- Category: Technical 
- P: 0.4
- Impact: 1
- Cost: 2 days
- Exposure: 0.4 x 2 = 0.8

### JR-02: Inaccurrate weather unit conversion
Given that the new unit toggle converts temp and wind speed from imperial to metric, there's a concern that the conversion formulas or repeated conversions can result in misleading estimates.

- Category: Technical
- P: 0.2
- Impact: 2
- Cost: 1 day
- Exposure: 0.2 x 1 = 0.2

### RMMM for JR-01 (Owner: Jacobo Ramos)

- Response: Mitigate
- Mitigation: Instead of making a new version of the formula, in the background the input of the user will be converted back to the units that the formula wildfire risk uses. 
- Monitoring: I should watch for discrepancies in tests. I should run tests that compare technically and manually proved metrics that would give the same result and are equivalent, and so they shall give the same percentage as a result.
- Management: Undo the change, revise the conversion of units.
- Status: Open

### RMMM for JR-02 (Owner: Jacobo Ramos)

- Response: Mitigate
- Mitigation: Ensure that the input is only passed ONCE, conversion of units SHALL happen before calculation. So we need to change what is called when the calculate button is pressed and ensure that calculation of wildfire risk is called only once.
- Montoring: Run tests ensuring the metric conversion occurs once only.
- ManagementL Undo the change, revise flow when user input is recieved.
- Status: Open

## AI Disclosure
Used ChatGPT to correct JR-01 as the first iteration of it was deemed irrelevant by JR-02. Had to ensure both stayed relevant.

