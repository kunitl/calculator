const display = document.querySelector(".display");

const displayText = document.querySelector(".displayText");

const operatorButtons = document.querySelectorAll(".operator");

let num1;
let num2;
let operator;
let result;
let numString = "";
displayText.textContent = 0;
let operatorClicked = 0;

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
  if (event.target.className === "digit" || event.target.className === "dot") {
    // If at the beginning, user enter number 0, then just show 0 until user enter other digits
    if (numString === "" && event.target.textContent === "0") {
      displayText.textContent = 0;
      for (const operatorButton of operatorButtons) {
        operatorButton.disabled = false;
      }
    } else {
      if (numString === "" && event.target.textContent === ".") {
        numString = "0.";
      }
      if (!numString.includes(".") || event.target.textContent !== ".") {
        numString += event.target.textContent;
      }
      displayText.textContent = numString;
      displayText.scrollLeft = displayText.scrollWidth;
      for (const operatorButton of operatorButtons) {
        operatorButton.disabled = false;
      }
    }
  }
  if (
    event.target.className === "equal" ||
    event.target.classList.contains("operator")
  ) {
    displayText.textContent = result;
  }
  if (event.target.className === "backspace") {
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
  }
  if (event.target.className === "clear") {
    clearDisplay();
  }
  autoResizeText(displayText);
}

function clearDisplay() {
  displayText.textContent = 0;
  numString = "";
  num1 = 0;
  num2 = 0;
  result = 0;
  operator = "";
  operatorClicked = 0;
  displayText.style.fontSize = "48px";
  for (const operatorButton of operatorButtons) {
    operatorButton.disabled = false;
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
clearButton.addEventListener("click", (event) => {
  populateDisplay(event);
  clearButton.blur();
});

const backSpaceButton = document.querySelector(".backspace");
backSpaceButton.addEventListener("click", (event) => {
  populateDisplay(event);
  backSpaceButton.blur();
});

const divideButton = document.querySelector(".divide");
divideButton.addEventListener("click", (event) => {
  if (!operatorClicked) {
    num1 = parseFloat(displayText.textContent);
    numString = "";
    operator = divide;
  }
  operatorClicked += 1;
  if (operatorClicked > 1) {
    num2 = parseFloat(displayText.textContent);
    if ((numString || num2 === 0) && num1) {
      result = operate(operator, num1, num2);
      if (Number.isFinite(result)) {
        if (result.toString().includes("e")) {
          populateDisplay(event);
        } else {
          result = +(Math.round(result + "e+4") + "e-4");
          populateDisplay(event);
        }
      } else {
        result = "Cannot divide by zero";
        populateDisplay(event);
        for (const operatorButton of operatorButtons) {
          operatorButton.disabled = true;
        }
        numString = "";
        num1 = 0;
        num2 = 0;
        result = 0;
        operator = "";
        operatorClicked = 0;
      }
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = divide;
    } else {
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = divide;
    }
  }
  divideButton.blur();
});

const multiplyButton = document.querySelector(".multiply");
multiplyButton.addEventListener("click", (event) => {
  if (!operatorClicked) {
    num1 = parseFloat(displayText.textContent);
    numString = "";
    operator = multiply;
  }
  operatorClicked += 1;
  if (operatorClicked > 1) {
    num2 = parseFloat(displayText.textContent);
    if ((numString || num2 === 0) && num1) {
      result = operate(operator, num1, num2);
      if (Number.isFinite(result)) {
        if (result.toString().includes("e")) {
          populateDisplay(event);
        } else {
          result = +(Math.round(result + "e+4") + "e-4");
          populateDisplay(event);
        }
      } else {
        result = "Cannot divide by zero";
        populateDisplay(event);
        for (const operatorButton of operatorButtons) {
          operatorButton.disabled = true;
        }
        numString = "";
        num1 = 0;
        num2 = 0;
        result = 0;
        operator = "";
        operatorClicked = 0;
      }
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = multiply;
    } else {
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = multiply;
    }
  }
  multiplyButton.blur();
});

const subtractButton = document.querySelector(".subtract");
subtractButton.addEventListener("click", (event) => {
  if (!operatorClicked) {
    num1 = parseFloat(displayText.textContent);
    numString = "";
    operator = subtract;
  }
  operatorClicked += 1;
  if (operatorClicked > 1) {
    num2 = parseFloat(displayText.textContent);
    if ((numString || num2 === 0) && num1) {
      result = operate(operator, num1, num2);
      if (Number.isFinite(result)) {
        if (result.toString().includes("e")) {
          populateDisplay(event);
        } else {
          result = +(Math.round(result + "e+4") + "e-4");
          populateDisplay(event);
        }
      } else {
        result = "Cannot divide by zero";
        populateDisplay(event);
        for (const operatorButton of operatorButtons) {
          operatorButton.disabled = true;
        }
        numString = "";
        num1 = 0;
        num2 = 0;
        result = 0;
        operator = "";
        operatorClicked = 0;
      }
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = subtract;
    } else {
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = subtract;
    }
  }
  subtractButton.blur();
});

const addButton = document.querySelector(".add");
addButton.addEventListener("click", (event) => {
  if (!operatorClicked) {
    num1 = parseFloat(displayText.textContent);
    numString = "";
    operator = add;
  }
  operatorClicked += 1;
  if (operatorClicked > 1) {
    num2 = parseFloat(displayText.textContent);
    if ((numString || num2 === 0) && num1) {
      result = operate(operator, num1, num2);
      if (Number.isFinite(result)) {
        if (result.toString().includes("e")) {
          populateDisplay(event);
        } else {
          result = +(Math.round(result + "e+4") + "e-4");
          populateDisplay(event);
        }
      } else {
        result = "Cannot divide by zero";
        populateDisplay(event);
        for (const operatorButton of operatorButtons) {
          operatorButton.disabled = true;
          numString = "";
          num1 = 0;
          num2 = 0;
          result = 0;
          operator = "";
          operatorClicked = 0;
        }
      }
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = add;
    } else {
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = add;
    }
  }
  addButton.blur();
});

const equalButton = document.querySelector(".equal");
equalButton.addEventListener("click", (event) => {
  if (operatorClicked) {
    num2 = parseFloat(displayText.textContent);
    if (numString || num2 === 0) {
      result = operate(operator, num1, num2);
      if (Number.isFinite(result)) {
        if (result.toString().includes("e")) {
          populateDisplay(event);
        } else {
          result = +(Math.round(result + "e+4") + "e-4");
          populateDisplay(event);
        }
      } else {
        result = "Cannot divide by zero";
        populateDisplay(event);
        for (const operatorButton of operatorButtons) {
          operatorButton.disabled = true;
        }
      }
      numString = "";
      num1 = 0;
      num2 = 0;
      result = 0;
      operator = "";
      operatorClicked = 0;
    }
    equalButton.blur();
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.key >= "0" && event.key <= "9") || event.key === ".") {
    if (numString === "" && event.key === "0") {
      displayText.textContent = 0;
      autoResizeText(displayText);
      for (const operatorButton of operatorButtons) {
        operatorButton.disabled = false;
      }
    } else {
      if (numString === "" && event.key === ".") {
        numString = "0.";
      }
      if (!numString.includes(".") || event.key !== ".") {
        numString += event.key;
      }
      displayText.textContent = numString;
      displayText.scrollLeft = displayText.scrollWidth;
      autoResizeText(displayText);
      for (const operatorButton of operatorButtons) {
        operatorButton.disabled = false;
      }
    }
  }
  if (event.key === "/") {
    if (!operatorClicked) {
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = divide;
    }
    operatorClicked += 1;
    if (operatorClicked > 1) {
      num2 = parseFloat(displayText.textContent);
      if ((numString || num2 === 0) && num1) {
        result = operate(operator, num1, num2);
        if (result.toString().includes("e")) {
          displayText.textContent = result;
        } else {
          result = +(Math.round(result + "e+4") + "e-4");
          displayText.textContent = result;
        }
        autoResizeText(displayText);
        num1 = parseFloat(displayText.textContent);
        numString = "";
        operator = divide;
      } else {
        num1 = parseFloat(displayText.textContent);
        numString = "";
        operator = divide;
      }
    }
  }
  if (event.key === "*") {
    if (!operatorClicked) {
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = multiply;
    }
    operatorClicked += 1;
    if (operatorClicked > 1) {
      num2 = parseFloat(displayText.textContent);
      if ((numString || num2 === 0) && num1) {
        result = operate(operator, num1, num2);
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
          for (const operatorButton of operatorButtons) {
            operatorButton.disabled = true;
          }
          numString = "";
          num1 = 0;
          num2 = 0;
          result = 0;
          operator = "";
          operatorClicked = 0;
        }
        autoResizeText(displayText);
        num1 = parseFloat(displayText.textContent);
        numString = "";
        operator = multiply;
      } else {
        num1 = parseFloat(displayText.textContent);
        numString = "";
        operator = multiply;
      }
    }
  }
  if (event.key === "-") {
    if (!operatorClicked) {
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = subtract;
    }
    operatorClicked += 1;
    if (operatorClicked > 1) {
      num2 = parseFloat(displayText.textContent);
      if ((numString || num2 === 0) && num1) {
        result = operate(operator, num1, num2);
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
          for (const operatorButton of operatorButtons) {
            operatorButton.disabled = true;
          }
          numString = "";
          num1 = 0;
          num2 = 0;
          result = 0;
          operator = "";
          operatorClicked = 0;
        }
        autoResizeText(displayText);
        num1 = parseFloat(displayText.textContent);
        numString = "";
        operator = subtract;
      } else {
        num1 = parseFloat(displayText.textContent);
        numString = "";
        operator = subtract;
      }
    }
  }
  if (event.key === "+") {
    if (!operatorClicked) {
      num1 = parseFloat(displayText.textContent);
      numString = "";
      operator = add;
    }
    operatorClicked += 1;
    if (operatorClicked > 1) {
      num2 = parseFloat(displayText.textContent);
      if ((numString || num2 === 0) && num1) {
        result = operate(operator, num1, num2);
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
          for (const operatorButton of operatorButtons) {
            operatorButton.disabled = true;
          }
          numString = "";
          num1 = 0;
          num2 = 0;
          result = 0;
          operator = "";
          operatorClicked = 0;
        }
        autoResizeText(displayText);
        num1 = parseFloat(displayText.textContent);
        numString = "";
        operator = add;
      } else {
        num1 = parseFloat(displayText.textContent);
        numString = "";
        operator = add;
      }
    }
  }
  if (event.key === "Enter" || event.key === "=") {
    if (operatorClicked) {
      num2 = parseFloat(displayText.textContent);
      if (numString || num2 === 0) {
        result = operate(operator, num1, num2);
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
          for (const operatorButton of operatorButtons) {
            operatorButton.disabled = true;
          }
        }
        autoResizeText(displayText);
        numString = "";
        num1 = 0;
        num2 = 0;
        result = 0;
        operator = "";
        operatorClicked = 0;
      }
    }
  }
  if (event.key === "Backspace") {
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
  if (event.key === "Escape") {
    clearDisplay();
  }
  switch (event.key) {
    case "/":
      if (divideButton.disabled === false) {
        divideButton.classList.add("key-pressed");
      }
      break;
    case "*":
      if (multiplyButton.disabled === false) {
        multiplyButton.classList.add("key-pressed");
      }
      break;
    case "-":
      if (subtractButton.disabled === false) {
        subtractButton.classList.add("key-pressed");
      }
      break;
    case "+":
      if (addButton.disabled === false) {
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
