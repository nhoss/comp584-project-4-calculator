const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";
let previousInput = null;
let currentOperator = null;
let shouldResetScreen = false;

function updateScreen() {
  screen.textContent = currentInput;
}

function inputNumber(number) {
  if (currentInput === "0" || shouldResetScreen) {
    currentInput = number;
    shouldResetScreen = false;
  } else {
    currentInput += number;
  }
}

function setOperator(operator) {
  if (currentOperator !== null && !shouldResetScreen) {
    calculateResult();
  }

  previousInput = currentInput;
  currentOperator = operator;
  shouldResetScreen = true;
}

function calculateResult() {
  if (currentOperator === null || previousInput === null) {
    return;
  }

  const firstNumber = parseFloat(previousInput);
  const secondNumber = parseFloat(currentInput);
  let result = 0;

  if (currentOperator === "add") {
    result = firstNumber + secondNumber;
  } else if (currentOperator === "subtract") {
    result = firstNumber - secondNumber;
  } else if (currentOperator === "multiply") {
    result = firstNumber * secondNumber;
  } else if (currentOperator === "divide") {
    if (secondNumber === 0) {
      currentInput = "Error";
      previousInput = null;
      currentOperator = null;
      shouldResetScreen = true;
      updateScreen();
      return;
    }
    result = firstNumber / secondNumber;
  }

  currentInput = Number.isInteger(result) ? String(result) : String(parseFloat(result.toFixed(10)));
  previousInput = null;
  currentOperator = null;
  shouldResetScreen = true;
}

function clearCalculator() {
  currentInput = "0";
  previousInput = null;
  currentOperator = null;
  shouldResetScreen = false;
}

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

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const value = button.dataset.value;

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

    updateScreen();
  });
});

updateScreen();