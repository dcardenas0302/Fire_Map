# Liliana Carrillo

## My Risks

### R1: Incorrect or Missing Error Messages
Given that °F and mph values will require extra steps to use for calculations, there is concern that error messages for invalid or nonexistent °F and mph values will no longer display or will not display correctly.
- Category: Technical 
- P: 0.4
- Impact: 3
- Cost: 2 days
- Exposure: 0.4 x 2 = 0.8

## RMMM for R1: Liliana C. owns this risk

- Response: Mitigate
- Mitigation: If °F or mph values go through a different calculation and set of code, make sure the proper error messages are still connected to the input values, and change triggers for error messages depending on if inputs will be evaluated before or after conversion, or both.
- Monitoring: Make sure previous tests still pass, and check for correct error messages when using the website.
- Management: If improper or non-existent error messages happen, I will use the input that triggered that response to trace what part of the code the bug could be in, fix it, and create a test for it.
- Status: closed

### R2: Conflicting merges due to inconsistent or incompatible reviews and edits.
Given that edits will be made by multiple teammates to the same code and there are no set work or review times for each person, there is concern that our code may diverge significantly and cause merging problems.

- Category: Project
- P: 0.3
- Impact: 2
- Cost: 2 day
- Exposure: 0.3 x 2 = 0.6

## RMMM for R2: Liliana C. owns this risk

- Response: Mitigate
- Mitigation: Stagger work times, or review teammates' work/changes before starting mine.
- Monitoring: Checking the repository or group chat for pull requests.
- Management: Review conflicts in code and resolve them with people involved in that code segment.
- Status: Open

## AI Disclosure
ChatGPT was used to create the MD template.
