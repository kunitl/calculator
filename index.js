let num1;
let num2;
let operator;
let result;
let numString = "";
let operatorClicked = 0;

const display = document.querySelector(".display");
const displayText = document.querySelector(".displayText");
displayText.textContent = 0;

const digitButtons = document.querySelectorAll(".digit");
for (const digitButton of digitButtons) {
  digitButton.addEventListener("click", (event) => {
    populateDisplay(event);
    digitButton.blur();
  });
}

const dotButton = document.querySelector(".dot");
dotButton.addEventListener("click", (event) => {
  populateDisplay(event);
  dotButton.blur();
});

const clearButton = document.querySelector(".clear");
clearButton.addEventListener("click", () => {
  clearDisplay();
  clearButton.blur();
});

const backSpaceButton = document.querySelector(".backspace");
backSpaceButton.addEventListener("click", () => {
  handleBackspace();
  backSpaceButton.blur();
});

const divideButton = document.querySelector(".divide");
divideButton.addEventListener("click", () => {
  handleOperators(divide);
  divideButton.blur();
});

const multiplyButton = document.querySelector(".multiply");
multiplyButton.addEventListener("click", () => {
  handleOperators(multiply);
  multiplyButton.blur();
});

const subtractButton = document.querySelector(".subtract");
subtractButton.addEventListener("click", () => {
  handleOperators(subtract);
  subtractButton.blur();
});

const addButton = document.querySelector(".add");
addButton.addEventListener("click", () => {
  handleOperators(add);
  addButton.blur();
});

const equalButton = document.querySelector(".equal");
equalButton.addEventListener("click", () => {
  handleEquals();
  equalButton.blur();
});

document.addEventListener("keydown", (event) => {
  if ((event.key >= "0" && event.key <= "9") || event.key === ".") {
    handleDigitsAndDot(event.key);
  }
  if (event.key === "/") {
    handleOperators(divide);
  }
  if (event.key === "*") {
    handleOperators(multiply);
  }
  if (event.key === "-") {
    handleOperators(subtract);
  }
  if (event.key === "+") {
    handleOperators(add);
  }
  if (event.key === "Enter" || event.key === "=") {
    handleEquals();
  }
  if (event.key === "Backspace") {
    handleBackspace();
  }
  if (event.key === "Escape") {
    clearDisplay();
  }
  switch (event.key) {
    case "/":
      if (!divideButton.disabled) {
        divideButton.classList.add("key-pressed");
      }
      break;
    case "*":
      if (!multiplyButton.disabled) {
        multiplyButton.classList.add("key-pressed");
      }
      break;
    case "-":
      if (!subtractButton.disabled) {
        subtractButton.classList.add("key-pressed");
      }
      break;
    case "+":
      if (!addButton.disabled) {
        addButton.classList.add("key-pressed");
      }
      break;
    case "Enter":
    case "=":
      equalButton.classList.add("key-pressed");
      break;
    case "Backspace":
      backSpaceButton.classList.add("key-pressed");
      break;
    case "Escape":
      clearButton.classList.add("key-pressed");
      break;
    default:
      break;
  }
  for (const digitButton of digitButtons) {
    if (digitButton.textContent === event.key) {
      digitButton.classList.add("key-pressed");
    }
  }
});

document.addEventListener("keyup", (event) => {
  switch (event.key) {
    case "/":
      divideButton.classList.remove("key-pressed");
      break;
    case "*":
    case "8":
      multiplyButton.classList.remove("key-pressed");
      break;
    case "-":
      subtractButton.classList.remove("key-pressed");
      break;
    case "+":
    case "=":
      addButton.classList.remove("key-pressed");
      equalButton.classList.remove("key-pressed");
      break;
    case "Enter":
    case "=":
      equalButton.classList.remove("key-pressed");
      break;
    case "Backspace":
      backSpaceButton.classList.remove("key-pressed");
      break;
    case "Escape":
      clearButton.classList.remove("key-pressed");
      break;
    default:
      break;
  }
  for (const digitButton of digitButtons) {
    if (digitButton.textContent === event.key) {
      digitButton.classList.remove("key-pressed");
    }
  }
});

function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  return num1 / num2;
}

function operate(operator, num1, num2) {
  return operator(num1, num2);
}

function populateDisplay(event) {
  handleDigitsAndDot(event.target.textContent);
}

function handleDigitsAndDot(key) {
  if (numString === "" && key === "0") {
    displayText.textContent = 0;
  } else {
    if (numString === "" && key === ".") {
      numString = "0.";
    }
    if (!numString.includes(".") || key !== ".") {
      numString += key;
    }
    displayText.textContent = numString;
    displayText.scrollLeft = displayText.scrollWidth;
  }
  setOperatorButtonsDisabled(false);
  autoResizeText(displayText);
}

function handleOperators(operatorFunc) {
  if (!operatorClicked) {
    num1 = parseFloat(displayText.textContent);
    numString = "";
    operator = operatorFunc;
  }
  operatorClicked += 1;
  if (operatorClicked > 1) {
    num2 = parseFloat(displayText.textContent);
    if ((numString || num2 === 0) && num1) {
      result = operate(operator, num1, num2);
      handleCalculationResult(result, true);
    }
    num1 = parseFloat(displayText.textContent);
    numString = "";
    operator = operatorFunc;
  }
}

function handleEquals() {
  if (operatorClicked) {
    num2 = parseFloat(displayText.textContent);
    if ((numString || num2 === 0) && num1) {
      result = operate(operator, num1, num2);
      handleCalculationResult(result);
      clearState();
    }
  }
}

function handleBackspace() {
  if (displayText.textContent === "Cannot divide by zero") {
    clearDisplay();
  }
  if (displayText.textContent.length > 1) {
    displayText.textContent = displayText.textContent.slice(0, -1);
    numString = displayText.textContent;
  } else {
    numString = "";
    displayText.textContent = 0;
  }
  autoResizeText(displayText);
}

function handleCalculationResult(result, shouldClearState = false) {
  if (Number.isFinite(result)) {
    if (result.toString().includes("e")) {
      displayText.textContent = result;
    } else {
      result = +(Math.round(result + "e+4") + "e-4");
      displayText.textContent = result;
    }
  } else {
    result = "Cannot divide by zero";
    displayText.textContent = result;
    setOperatorButtonsDisabled();
    if (shouldClearState) {
      clearState();
    }
  }
  autoResizeText(displayText);
}

function clearState() {
  numString = "";
  num1 = 0;
  num2 = 0;
  result = 0;
  operator = "";
  operatorClicked = 0;
}

function clearDisplay() {
  clearState();
  displayText.textContent = 0;
  displayText.style.fontSize = "48px";
  setOperatorButtonsDisabled(false);
}

function setOperatorButtonsDisabled(state = true) {
  const operatorButtons = document.querySelectorAll(".operator");
  for (const operatorButton of operatorButtons) {
    operatorButton.disabled = state;
  }
}

function autoResizeText(el, minSize = 24, maxSize = 48) {
  const container = el.parentElement;
  let fontSize = maxSize;

  el.style.whiteSpace = "nowrap";

  el.style.fontSize = maxSize + "px";

  const containerWidth =
    container.clientWidth -
    parseFloat(getComputedStyle(container).paddingLeft) -
    parseFloat(getComputedStyle(container).paddingRight);

  while (el.scrollWidth > containerWidth && fontSize > minSize) {
    fontSize -= 1;
    el.style.fontSize = fontSize + "px";
  }
}
