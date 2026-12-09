/**
 * Conversion list:
 * Wind Speed: 1 m/s = 2.23694 mph
 * Temperature: Celsius to Fahrenheit: (°C × 9/5) + 32 = °F
 * 
 * I need a way to check what kind of input the user has entered.
 * So in the unserinput.js I need a button or so that toggles the type of input 
 * that the user is doing. 
 * 
 * And so that's passed on when calling calculateRisk there's something too passed on which 
 * indicates what kind of input the user has entered.
 * 
 * So if the user has entered wind speed in mph then the function will convert it to m/s before calculating the risk.
 */

function unitConversion(value, type) {

    if (type === "mph") {
        // Convert wind speed from mph to m/s
        return value / 2.23694;
    }
    if (type === "°F") {
        // Convert temperature from fareinheit to celsius
        return (value - 32) * 5/9;
    }
    return value;
}

if (typeof module !== "undefined") {
    module.exports = unitConversion;
}