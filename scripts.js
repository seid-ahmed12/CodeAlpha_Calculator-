let display = document.getElementById("display");

function appendToDisplay(input) {
  const operators = ["+", "-", "*", "/"];
  let currentValue = display.value;
  let lastChar = currentValue.slice(-1);

  // Replace last operator with new one if user changes mind

  if (operators.includes(input)) {
    if (operators.includes(lastChar)) {
      // replace last operator
      display.value = currentValue.slice(0, -1) + input;
      return;
    } else if (currentValue === "") {
      return; // Don't allow starting with operators
    }
  }

  // Prevent multiple operators in a row
  if (operators.includes(input)) {
    if (currentValue === "" || operators.includes(lastChar)) {
      return; // do not allow starting with or repeating an operator
    }
  }

  // Prevent multiple decimal points in a single number.
  if (input === ".") {
    let lastOperatorIndex = Math.max(
      currentValue.lastIndexOf("+"),
      currentValue.lastIndexOf("-"),
      currentValue.lastIndexOf("*"),
      currentValue.lastIndexOf("/")
    );
    let lastNumber = currentValue.slice(lastOperatorIndex + 1);

    if (lastNumber.includes(".")) {
      return;
    }
  }

  // Prevent multiple leading zeros.
  if (input >= "0" && input <= "9") {
    let lastOperatorIndex = Math.max(
      currentValue.lastIndexOf("+"),
      currentValue.lastIndexOf("-"),
      currentValue.lastIndexOf("*"),
      currentValue.lastIndexOf("/")
    );
    let lastNumber = currentValue.slice(lastOperatorIndex + 1);

    if (lastNumber === "0") {
      return;
    }
  }
  display.value += input;
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

function clearAll() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.toString().slice(0, -1);
}
