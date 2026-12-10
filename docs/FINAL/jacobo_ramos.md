## Jacobo Ramos - Team 8

### My Part
Included unitconversion.js which checks the type of an input to convert it to the type needed for a proper calculaterisk.js
Issue: https://github.com/dcardenas0302/Fire_Map/issues/114
Also fixed: https://github.com/dcardenas0302/Fire_Map/issues/73 because it was still open.
Fixed by Noam Garibi later on.

### My Code
My Code PR: https://github.com/dcardenas0302/Fire_Map/pull/135

### My Tests
unitConversion converts wind speed from mph to m/s. This one checks is 10mph is convered into some approximation of 5 m/s
    
unitConversion converts temperature from Celsius to Fahrenheit. This one checks if 25 celcius is converted into 77

All located in the automated risk.test.js

![After Implementation Test](screenshots/jacobo_ramos_test_after.png)

### Full Suite
![Full Suite](screenshots/jacobo_ramos_full_suite.png)

### My Risk

JR-02: Inaccurrate weather unit conversion:
- To prevent JR-02 from happening in the future the current architecture is planned so that after the user toggles an input type, then the program checks what input type is recieved and so if its the one that needs conversion it is converted and AFTER that calculateRisk happens.
- Trigger Fired: No
- Final Status: Closed

### AI Disclosure
Used chatGPT to solve a small formatting issue on the new test related to the pure unitconversion.js written, no code