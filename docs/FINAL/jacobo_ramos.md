## Jacobo Ramos
## Team 8

### My Part
Included unitconversion.js which checks the type of an input to convert it to the type needed for a proper calculaterisk.js

### My Code
TODO - PRs have not been sent

### My Tests
unitConversion converts wind speed from mph to m/s. This one checks is 10mph is convered into some approximation of 5 m/s
    
unitConversion converts temperature from Celsius to Fahrenheit. This one checks if 25 celcius is converted into 77

![After Implementation Test](screenshots/jacobo_ramos_test_after.png)

### Full Suite
TODO

### My Risk

JR-02: Inaccurrate weather unit conversion:
- To prevent JR-02 from happening in the future the current architecture is planned so that after the user toggles an input type, then the program checks what input type is recieved and so if its the one that needs conversion it is converted and AFTER that calculateRisk happens.

### AI Disclosure
Used chatGPT to solve a small formatting issue on the new test related to the pure unitconversion.js written, no code