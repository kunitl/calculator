// ========================================
// GLOBAL STATE VARIABLES
// ========================================
// These variables store the calculator's current state

let num1; // First number in the operation
let num2; // Second number in the operation
let operator; // The operation function (add, subtract, multiply, divide)
let result; // Result of the calculation
let numString = ""; // String representation of current number being entered
let operatorClicked = 0; // Counter tracking how many operators have been clicked
let isFirstZero = true; // Tracks if we're at the initial "0" state (prevents "05" but allows "50")

// ========================================
// DOM ELEMENT REFERENCES
// ========================================
// Cache DOM elements for better performance

const displayText = document.querySelector(".displayText");
displayText.textContent = 0; // Initialize display to show 0

const operatorButtons = document.querySelectorAll(".operator");

// ========================================
// EVENT LISTENERS - DIGIT BUTTONS
// ========================================
// Add click handlers to all digit buttons (0-9)

const digitButtons = document.querySelectorAll(".digit");
for (const digitButton of digitButtons) {
  digitButton.addEventListener("click", (event) => {
    populateDisplay(event);
    digitButton.blur(); // Remove focus to prevent keyboard events from triggering button
  });
}

// Decimal point button
const dotButton = document.querySelector(".dot");
dotButton.addEventListener("click", (event) => {
  populateDisplay(event);
  dotButton.blur();
});

// ========================================
// EVENT LISTENERS - UTILITY BUTTONS
// ========================================

// Clear button - resets calculator to initial state
const clearButton = document.querySelector(".clear");
clearButton.addEventListener("click", () => {
  clearDisplay();
  clearButton.blur();
});

// Backspace button - removes last digit
const backSpaceButton = document.querySelector(".backspace");
backSpaceButton.addEventListener("click", () => {
  handleBackspace();
  backSpaceButton.blur();
});

// ========================================
// EVENT LISTENERS - OPERATOR BUTTONS
// ========================================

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

// Equal button - calculates and displays final result
const equalButton = document.querySelector(".equal");
equalButton.addEventListener("click", () => {
  handleEquals();
  equalButton.blur();
});

// ========================================
// KEYBOARD EVENT LISTENERS
// ========================================

// Keydown handler - processes all keyboard input
document.addEventListener("keydown", (event) => {
  // List of keys the calculator uses
  const calculatorKeys = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    ".",
    "/",
    "*",
    "-",
    "+",
    "=",
    "Enter",
    "Backspace",
    "Escape",
  ];

  // Prevent default browser behavior for calculator keys
  // This prevents Firefox Quick Find (/) and other browser shortcuts
  if (calculatorKeys.includes(event.key)) {
    event.preventDefault();
  }

  // Handle digit keys (0-9) and decimal point
  if ((event.key >= "0" && event.key <= "9") || event.key === ".") {
    handleDigitsAndDot(event.key);
  }

  // Handle operator keys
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

  // Handle Enter and = for equals functionality
  if (event.key === "Enter" || event.key === "=") {
    handleEquals();
  }

  // Handle Backspace key
  if (event.key === "Backspace") {
    handleBackspace();
  }

  // Handle Escape key for clearing
  if (event.key === "Escape") {
    clearDisplay();
  }

  // Add visual feedback (key-pressed class) to corresponding buttons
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

  // Add visual feedback to digit buttons
  for (const digitButton of digitButtons) {
    if (digitButton.textContent === event.key) {
      digitButton.classList.add("key-pressed");
    }
  }
});

// Keyup handler - removes visual feedback when key is released
document.addEventListener("keyup", (event) => {
  switch (event.key) {
    case "/":
      divideButton.classList.remove("key-pressed");
      break;
    case "*":
    case "8": // Handle Shift+8 for * on some keyboards
      multiplyButton.classList.remove("key-pressed");
      break;
    case "-":
      subtractButton.classList.remove("key-pressed");
      break;
    case "+":
    case "=": // Handle Shift+= for + on some keyboards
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

  // Remove visual feedback from digit buttons
  for (const digitButton of digitButtons) {
    if (digitButton.textContent === event.key) {
      digitButton.classList.remove("key-pressed");
    }
  }
});

// ========================================
// BASIC ARITHMETIC FUNCTIONS
// ========================================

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

// Executes the operation by calling the appropriate function
function operate(operator, num1, num2) {
  return operator(num1, num2);
}

// ========================================
// DISPLAY HANDLING FUNCTIONS
// ========================================

/**
 * Wrapper function for handling button clicks
 * Extracts text content from button and passes to handleDigitsAndDot
 */
function populateDisplay(event) {
  handleDigitsAndDot(event.target.textContent);
}

/**
 * Handles digit and decimal point input
 * TRICKY LOGIC: Prevents multiple zeros at the start and multiple decimal points
 */
function handleDigitsAndDot(key) {
  // Special case: At the start, typing 0 repeatedly shows only one 0
  // This prevents the display from showing "000" when user presses 0 multiple times
  if (isFirstZero && key === "0") {
    numString = "0";
  } else {
    // Prevent multiple decimal points: only add the key if it's not a duplicate decimal
    if (!numString.includes(".") || key !== ".") {
      // TRICKY LOGIC: When typing the first non-zero digit after initial "0",
      // clear the "0" first so we get "5" instead of "05"
      // If starting with decimal point, prepend "0."
      if (isFirstZero) {
        if (key === ".") {
          numString = "0";
        } else {
          numString = "";
        }
        isFirstZero = false; // No longer at initial zero state
      }
      numString += key;
    }
  }
  displayText.textContent = numString;
  // Update display and scroll to show the latest digits
  displayText.scrollLeft = displayText.scrollWidth; // Ensures rightmost digits are visible

  // Re-enable operator buttons (they may have been disabled after an error)
  setOperatorButtonsDisabled(false);

  // Adjust font size if the number is too long
  autoResizeText(displayText);
}

/**
 * Handles operator button clicks (+, -, *, /)
 * TRICKY LOGIC: Manages chained operations (e.g., 5 + 3 - 2)
 */
function handleOperators(operatorFunc) {
  // First operator click: store the first number
  if (!operatorClicked) {
    num1 = parseFloat(displayText.textContent);
    numString = ""; // Clear input string for next number
    operator = operatorFunc;
  }

  operatorClicked += 1;

  // Second+ operator click: calculate result with previous operator, then continue
  if (operatorClicked > 1) {
    num2 = parseFloat(displayText.textContent);

    // IMPORTANT: Only calculate if user entered a new number (numString is not empty)
    // This prevents "0 / 0" errors when clicking operators repeatedly at start
    if (numString) {
      result = operate(operator, num1, num2);
      // shouldClearState = true: Clear state on error for operators
      handleCalculationResult(result, true);
    }

    // Update num1 with the result for the next operation in the chain
    num1 = parseFloat(displayText.textContent);
    numString = "";
    operator = operatorFunc; // Update to the new operator
  }
}

/**
 * Handles equals button click
 * TRICKY LOGIC: Always clears state after displaying result
 */
function handleEquals() {
  // Only calculate if an operator was previously clicked
  if (operatorClicked) {
    num2 = parseFloat(displayText.textContent);

    // IMPORTANT: Only calculate if user entered a new number
    if (numString) {
      result = operate(operator, num1, num2);
      // shouldClearState = false: Don't clear inside function for equals
      handleCalculationResult(result);
      // Always clear state after equals, regardless of success or error
      clearState();
    }
  }
}

/**
 * Handles backspace functionality
 * Removes last digit or clears error message
 */
function handleBackspace() {
  // If showing error message, clear everything
  if (
    displayText.textContent === "Cannot divide by zero" ||
    displayText.textContent === "Result is undefined"
  ) {
    clearDisplay();
  }

  // Remove last character if more than one digit
  if (displayText.textContent.length > 1) {
    displayText.textContent = displayText.textContent.slice(0, -1);
    numString = displayText.textContent; // Keep numString in sync
  } else {
    // Last digit removed, reset to 0
    numString = "";
    displayText.textContent = 0;
  }

  autoResizeText(displayText);
}

/**
 * Displays calculation result and handles errors
 * @param {number} result - The calculation result
 * @param {boolean} shouldClearState - Whether to clear state on error
 *
 * TRICKY LOGIC: shouldClearState parameter handles different clear behaviors:
 * - For operators: Clear state only on error (true)
 * - For equals: Don't clear in function (false), caller clears separately
 */
function handleCalculationResult(result, shouldClearState = false) {
  if (Number.isFinite(result)) {
    // Handle scientific notation (very large or very small numbers)
    if (result.toString().includes("e")) {
      displayText.textContent = result;
    } else {
      // Round to 4 decimal places to prevent floating-point errors
      result = +(Math.round(result + "e+4") + "e-4");
      displayText.textContent = result;
    }
  } else {
    // Handle division by zero or other invalid operations
    if (Number.isNaN(result)) {
      result = "Result is undefined";
    } else {
      result = "Cannot divide by zero";
    }
    displayText.textContent = result;
    setOperatorButtonsDisabled(); // Disable operators when error is shown

    // Clear state only if requested (for operators, not for equals)
    if (shouldClearState) {
      clearState();
    }
  }

  autoResizeText(displayText);
}

// ========================================
// STATE MANAGEMENT FUNCTIONS
// ========================================

/**
 * Resets all calculator state variables to initial values
 */
function clearState() {
  numString = "";
  num1 = 0;
  num2 = 0;
  result = 0;
  operator = "";
  operatorClicked = 0;
  isFirstZero = true; // Reset to initial "0" state
}

/**
 * Clears display and resets calculator to initial state
 */
function clearDisplay() {
  clearState();
  displayText.textContent = 0;
  displayText.style.fontSize = "48px"; // Reset font size
  setOperatorButtonsDisabled(false); // Re-enable operator buttons
}

/**
 * Enables or disables all operator buttons
 * @param {boolean} state - true to disable, false to enable
 */
function setOperatorButtonsDisabled(state = true) {
  for (const operatorButton of operatorButtons) {
    operatorButton.disabled = state;
  }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Dynamically adjusts font size to fit text within container
 * @param {HTMLElement} el - The element to resize
 * @param {number} minSize - Minimum font size in pixels
 * @param {number} maxSize - Maximum font size in pixels
 */
function autoResizeText(el, minSize = 24, maxSize = 48) {
  const container = el.parentElement;
  let fontSize = maxSize;

  // Prevent text wrapping
  el.style.whiteSpace = "nowrap";

  // Start at maximum font size
  el.style.fontSize = maxSize + "px";

  // Calculate available width (accounting for padding)
  const containerWidth =
    container.clientWidth -
    parseFloat(getComputedStyle(container).paddingLeft) -
    parseFloat(getComputedStyle(container).paddingRight);

  // Decrease font size until text fits or minimum size is reached
  while (el.scrollWidth > containerWidth && fontSize > minSize) {
    fontSize -= 1;
    el.style.fontSize = fontSize + "px";
  }
}
