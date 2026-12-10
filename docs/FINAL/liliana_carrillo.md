## My Part

For my part, I have edited our explanation text to say that the days since rain must be from 0-7 days, and have ensured that previous tests followed this rule too. I have also made sure calculations were made after blank inputs were checked first, and created a test to check the boundaries of the days since rain input. I changed one of my tests to check for the exact error message displayed.

Here is my issue link: [Issue #128](https://github.com/dcardenas0302/Fire_Map/issues/128)

## My PRs

These are the links to my PR's:

[My PR commits](https://github.com/dcardenas0302/Fire_Map/commits/liliana_work2/)

## My Tests

This test is LC-09 and checks for days since rain above the 7:

[LC-09 Test](https://github.com/dcardenas0302/Fire_Map/commit/e4b5d3065358af1fce8f8bfab21ef26cb4ca5cc2)

It meets the criterion that all regression tests must pass, and that calculations of fire risks remain accurate.

This test is LC-03, and it checks for the exact error message that a blank humidity input should cause:

[LC-03 Test](https://github.com/dcardenas0302/Fire_Map/blob/liliana_work2/userinput.test.js)

It meets the same criterion as the first test.

## Test Screenshots

### Tests Before

![liliana_carrillo_test_before](https://github.com/user-attachments/assets/2f08f12f-569f-4830-a649-a63d6a31ab63)

### Tests After and Full Suite

![liliana_carrillo_test_after](https://github.com/user-attachments/assets/866109c0-a176-4fd5-93b5-61ed84031cd7)

## My Risk

The risks ID for this was LC-R1, and the trigger did fire because there were two error messages for humidity values, but only one was able to display. This led me to make it so that only one file, userinput.js tests for blanks, and the other, risk.js, tests for invalid inputs or inputs that are out of range. I also made sure that calculations were only done after blank inputs were checked. The risks has been now been mitigated.
