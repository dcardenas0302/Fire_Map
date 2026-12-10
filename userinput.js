
const container = document.createElement("div");
document.body.appendChild(container);

function makeLabeledInput(labelText, placeholder) {
  const wrapper = document.createElement("div");
  const label = document.createElement("label");
  label.textContent = labelText;
  const input = document.createElement("input");
  input.placeholder = placeholder;
  wrapper.appendChild(label);
  wrapper.appendChild(input);
  container.appendChild(wrapper);
  return input;
}

// Temperature input along with it's toggle
const input1 = makeLabeledInput("Temperature: ");
input1.dataset.unit = '°C'
input1.type = "number";
const toggleTemp = document.createElement('button');
toggleTemp.textContent = "°C";
input1.insertAdjacentElement('afterend', toggleTemp)

toggleTemp.addEventListener('click', () => {
  if (input1.dataset.unit == '°C') {
    if (input1.value.trim() !== "" &&
        Number.isFinite(Number(input1.value))) {
      input1.value = String(Number(input1.value) * 9 / 5 + 32);
    }
    input1.dataset.unit = '°F';
    toggleTemp.textContent = '°F';
  } else{
    if (input1.value.trim() !== "" &&
        Number.isFinite(Number(input1.value))) {
      input1.value = String(unitConversion(Number(input1.value), '°F'));
    }
    input1.dataset.unit = '°C';
    toggleTemp.textContent = "°C"

  }
});
input1.placeholder = "Enter Temperature";

// Set windspeed along with its toggle
const input2 = makeLabeledInput("Wind Speed: ");
input2.dataset.unit = 'm/s'
input2.type = "number";
const toggleSpeed = document.createElement('button');
toggleSpeed.textContent = "m/s";
input2.insertAdjacentElement('afterend', toggleSpeed)

toggleSpeed.addEventListener('click', () => {
  if (input2.dataset.unit == 'm/s') {
    if (input2.value.trim() !== "" &&
        Number.isFinite(Number(input2.value))) {
      input2.value = String(Number(input2.value) * 2.23694);
    }
    input2.dataset.unit = 'mph';
    toggleSpeed.textContent = 'mph';
  } else{
    if (input2.value.trim() !== "" &&
        Number.isFinite(Number(input2.value))) {
      input2.value = String(unitConversion(Number(input2.value), 'mph'));
    }
    input2.dataset.unit = 'm/s';
    toggleSpeed.textContent = "m/s"

  }
});
input2.placeholder = "Enter Wind Speed";

// Humidity and Days since rain
const input3 = makeLabeledInput("Humidity (%): ");
input3.type = "number";
input3.min = 0;
input3.max = 100;
input3.style.width = "100px";
input3.placeholder = "Enter Humidity";
const input4 = makeLabeledInput("Days Since Rain: ");
input4.type = "number";
input4.placeholder = "Enter Days Since Rain";

const button = document.createElement("button");
button.textContent = "Submit";
document.body.appendChild(button);

const resetButton = document.createElement("button");
resetButton.textContent = "Reset";
document.body.appendChild(resetButton);


const output = document.createElement("p");
output.id = "output";
document.body.appendChild(output);

button.addEventListener("click", () => {
  const input1Val = unitConversion(input1.value, input1.dataset.unit);
  const input2Val = unitConversion(input2.value, input2.dataset.unit);

  const temp = parseFloat(input1Val);
  const windSpeed = parseFloat(input2Val);
  const humidity = parseFloat(input3.value);
  const daysSinceRain = parseFloat(input4.value);


// Check whether any field was left blank
  const missingFields = [];

  if (input1.value.trim() === "") {
    missingFields.push("Invalid Temperature");
  }

  if (input2.value.trim() === "") {
    missingFields.push("Invalid Wind Speed");
  }

  if (input3.value.trim() === "" || input3.value.trim() < 0) {
    missingFields.push("Invalid Humidity");
  }

  if (input4.value.trim() === "") {
    missingFields.push("Invalid Days Since Rain");
  }

  if (missingFields.length > 0) {
    output.textContent =
      "Error: " + missingFields.join(", ");
    output.style.color = "red";
    return;
  }


  try {
  const risk = calculateRisk(temp, humidity, windSpeed, daysSinceRain);
  output.style.color = "black";
  output.textContent = "Wildfire Risk: " + risk + "%";
  } catch (error) {
    output.textContent = "Error: " + error.message;
    output.style.color = "red";
  }
});

resetButton.addEventListener("click", () =>{
  input1.value = "";
  input2.value = "";
  input3.value = "";
  input4.value = "";
  output.textContent = "";
});
