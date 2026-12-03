# Fire_Map
![banner](assets/firemap_banner.png)
## Original Team:
- Darrin Yun - Problem Framer
- Dylan Fermo - Solution Framer
- Jacob Black - Front End & Experience
- Diego Cardenas - Back-End and verification

## Inherited Team:
- Noam Garibi
- Ryder Garcia
- Liliana Carrillo
- Jacobo Ramos

Fire Map is a webpage that informs the user about the damage wildfires cause. It will then prompt the user for input via textboxes with labels. After the user submits their data it will calculate the risk of a wildfire in the area they gathered data from.
The risk value will be assessed by the program, and explain how severe the risk is. 

### How to run Fire_Map

Install these first:
- Git (check with: git --version)
- Node.js 20 or newer (check with: node --version)
- Any web browser

Node is only needed for the tests. The site is plain HTML and JavaScript, so there is no build step and no server.

Live demo: https://dcardenas0302.github.io/Fire_Map/

### To run it from a fresh clone:

Clone the repo:
- git clone https://github.com/dcardenas0302/Fire_Map.git
- Go into the folder: `cd Fire_Map`
- Open index.html in your browser (double-click it, or run “start index.html” on Windows or “open index.html” on Mac).

When it works, you will see the project title and summary at the top, a unit toggle, four input fields (Humidity, Wind Speed, Temperature, and Days Since Rain), Calculate and Reset buttons, and an output area.

### Measurement Units

Fire Map supports two measurement systems:

| Measurement | Imperial | Metric |
|---|---|---|
| Temperature | Fahrenheit (°F) | Celsius (°C) |
| Wind Speed | Miles per hour (mph) | Meters per second (m/s) |
| Humidity | Percentage (%) | Percentage (%) |
| Days Since Rain | Days | Days |

### How to use the calculator

1. Select your preferred measurement system using the unit toggle.
2. Enter the temperature and wind speed using the selected units.
3. Enter humidity as a percentage.
4. Enter the number of days since the last rainfall.
5. Click Calculate to display the wildfire risk score from 0 to 100.
6. Click Reset to clear the input fields.

### To run the tests: 

Switching between measurement systems updates the temperature and wind speed labels and converts values already entered. Imperial inputs are converted to metric before the wildfire risk is calculated, allowing both measurement systems to use the same risk calculation.
- Go into the folder: `cd Fire_Map`
- Install dependencies (first time only): `npm install`
- Run the tests: `npm test` 
- To test reset button open index.html, fill textboxes, click reset button. They should be emptied.

When it works, you will see “PASS tests/risk.test.js” and “Tests: X passed, X total”. The same test also runs automatically on every push and pull request through GitHub Actions.
