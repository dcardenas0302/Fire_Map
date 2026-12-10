/**
 * @jest-environment jsdom
 */

describe("Unit toggle", () => {
  beforeEach(() => {
    jest.resetModules();
    document.body.innerHTML = "";

    global.calculateRisk = require("./risk.js");
    global.unitConversion = require("./unitconversion.js");

    require("./userinput.js");
  });
  // Function made with claude
  const findButton = (text) =>
    [...document.querySelectorAll("button")].find((b) => b.textContent === text);

  // Auto fill in the form, press Submit and returns the risk number
  function submit(temp, wind, humidity, days) {
    const inputs = document.querySelectorAll("input");
    inputs[0].value = temp;
    inputs[1].value = wind;
    inputs[2].value = humidity;
    inputs[3].value = days;
    findButton("Submit").click();
    return parseFloat(document.querySelector("#output").textContent.replace("Wildfire Risk: ", ""));
  }

  test("AC1: the page has a temperature toggle and a wind speed toggle", () => {
    expect(findButton("°C")).toBeDefined();
    expect(findButton("m/s")).toBeDefined();
  });

  test("AC2: switching units changes the temperature and wind labels", () => {
    findButton("°C").click();
    findButton("m/s").click();

    expect(findButton("°F")).toBeDefined();
    expect(findButton("mph")).toBeDefined();

    // Switching back goes back to metric
    findButton("°F").click();
    findButton("mph").click();

    expect(findButton("°C")).toBeDefined();
    expect(findButton("m/s")).toBeDefined();
  });

  test("AC4: 86 °F and 22.4 mph give the same risk as 30 °C and 10 m/s (within 0.5)", () => {
    const metricRisk = submit("30", "10", "20", "5");

    findButton("°C").click();
    findButton("m/s").click();
    const imperialRisk = submit("86", "22.4", "20", "5");

    expect(imperialRisk).toBeCloseTo(metricRisk, 0);
  });
});
