// Select the screen element from HTML
const screen = document.getElementById("screen");

// Select all buttons
const buttons = document.querySelectorAll(".btn");

// Store current number shown on screen
let currentInput = "0";

// Store first number for calculations
let previousInput = null;

// Store current operator (+, -, ×, ÷)
let currentOperator = null;

// Controls whether screen should reset
let shouldResetScreen = false;

// Update what is shown on the calculator screen
function updateScreen() {
  screen.textContent = currentInput;
}

// Handle number input
function inputNumber(number) {
  // Replace screen if needed
  if (currentInput === "0" || shouldResetScreen) {
    currentInput = number;
    shouldResetScreen = false;
  } else {
    // Otherwise append number
    currentInput += number;
  }
}

// Handle operator input
function setOperator(operator) {
  // If there's already an operation, calculate first
  if (currentOperator !== null && !shouldResetScreen) {
    calculateResult();
  }

  // Save current number as first number
  previousInput = currentInput;

  // Save operator
  currentOperator = operator;

  // Prepare for next number
  shouldResetScreen = true;
}

// Perform calculation
function calculateResult() {
  // If missing data, stop
  if (currentOperator === null || previousInput === null) {
    return;
  }

  // Convert inputs to numbers
  const firstNumber = parseFloat(previousInput);
  const secondNumber = parseFloat(currentInput);

  let result = 0;

  // Perform correct operation
  if (currentOperator === "add") {
    result = firstNumber + secondNumber;
  } else if (currentOperator === "subtract") {
    result = firstNumber - secondNumber;
  } else if (currentOperator === "multiply") {
    result = firstNumber * secondNumber;
  } else if (currentOperator === "divide") {
    if (secondNumber === 0) {
      // Handle divide by zero
      currentInput = "Error";
      previousInput = null;
      currentOperator = null;
      shouldResetScreen = true;
      updateScreen();
      return;
    }
    result = firstNumber / secondNumber;
  }

  // Format result and store it
  currentInput = Number.isInteger(result)
    ? String(result)
    : String(parseFloat(result.toFixed(10)));

  // Reset for next calculation
  previousInput = null;
  currentOperator = null;
  shouldResetScreen = true;
}

// Clear everything
function clearCalculator() {
  currentInput = "0";
  previousInput = null;
  currentOperator = null;
  shouldResetScreen = false;
}

// Remove last digit
function backspace() {
  if (shouldResetScreen || currentInput === "Error") {
    currentInput = "0";
    shouldResetScreen = false;
    return;
  }

  if (currentInput.length === 1) {
    currentInput = "0";
  } else {
    currentInput = currentInput.slice(0, -1);
  }
}

// Add click event to every button
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const value = button.dataset.value;

    // Decide what to do based on button type
    if (action === "number") {
      inputNumber(value);
    } else if (action === "operator") {
      setOperator(value);
    } else if (action === "equals") {
      calculateResult();
    } else if (action === "clear") {
      clearCalculator();
    } else if (action === "backspace") {
      backspace();
    }

    // Update screen after every action
    updateScreen();
  });
});

// Initialize display
updateScreen();
