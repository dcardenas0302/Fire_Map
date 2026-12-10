/** @jest-environment jsdom */

const calculateRisk = require("../risk.js");
const unitConversion = require("../unitconversion.js");

describe("Ryder Garcia - Unit Toggle Acceptance Tests", () => {
  let inputs;
  let submitButton;

  beforeEach(() => {
    jest.resetModules();
    document.body.innerHTML = "";

    global.calculateRisk = calculateRisk;
    global.unitConversion = unitConversion;

    require("../userinput.js");

    inputs = document.querySelectorAll("input");

    submitButton = Array.from(
      document.querySelectorAll("button")
    ).find((button) =>
      /^(submit|calculate)$/i.test(button.textContent.trim())
    );

    expect(submitButton).toBeDefined();
  });

  afterEach(() => {
    delete global.calculateRisk;
    delete global.unitConversion;
  });

  function selectUnits(unit) {
    const tempToggle = inputs[0].nextElementSibling;
    const windToggle = inputs[1].nextElementSibling;

    expect(tempToggle).not.toBeNull();
    expect(windToggle).not.toBeNull();

    expect(tempToggle.tagName).toBe("BUTTON");
    expect(windToggle.tagName).toBe("BUTTON");

    const targetTemp = unit === "imperial" ? "°F" : "°C";
    const targetWind = unit === "imperial" ? "mph" : "m/s";

    if (tempToggle.textContent.trim() !== targetTemp) {
      tempToggle.click();
    }

    if (windToggle.textContent.trim() !== targetWind) {
      windToggle.click();
    }

    expect(tempToggle.textContent.trim()).toBe(targetTemp);
    expect(windToggle.textContent.trim()).toBe(targetWind);
  }

  function enterWeather(temp, wind, humidity, days) {
    inputs[0].value = String(temp);
    inputs[1].value = String(wind);
    inputs[2].value = String(humidity);
    inputs[3].value = String(days);
  }

  // RG-06: PR5 Acceptance Criterion 3
  test("RG-06: switching from 86 F to metric produces 30 C", () => {
    selectUnits("imperial");

    inputs[0].value = "86";

    selectUnits("metric");

    expect(Number(inputs[0].value)).toBeCloseTo(30, 5);
  });

  // RG-07: PR5 Acceptance Criterion 4
  test("RG-07: equivalent imperial and metric inputs produce the same risk", () => {
    selectUnits("imperial");

    enterWeather(86, 22.4, 50, 5);

    submitButton.click();

    const imperialRisk =
      document.querySelector("#output").textContent;

    expect(imperialRisk).toMatch(/^Wildfire Risk: \d+(\.\d+)?%$/);

    selectUnits("metric");

    enterWeather(30, 10, 50, 5);

    submitButton.click();

    const metricRisk =
      document.querySelector("#output").textContent;

    expect(metricRisk).toMatch(/^Wildfire Risk: \d+(\.\d+)?%$/);

    expect(imperialRisk).toBe(metricRisk);
  });

  // RG-08: Risk mitigation for RG-R01
  test("RG-08: negative imperial wind speed is rejected", () => {
    selectUnits("imperial");

    enterWeather(86, -10, 50, 5);

    submitButton.click();

    const output =
      document.querySelector("#output").textContent;

    expect(output).toMatch(/error/i);
    expect(output).toMatch(/wind/i);
    expect(output).not.toContain("Wildfire Risk:");
  });
});
