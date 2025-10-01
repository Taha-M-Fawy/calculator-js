let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecond = false;

const Result = document.getElementById("result");

function updateResult(value) {
  Result.textContent = value;
}

function pressNum(num) {
  if (!isSecond) {
    firstNumber += num;
    updateResult(firstNumber);
  } else {
    secondNumber += num;
    updateResult(secondNumber);
  }
}

function Operator(op) {
  if (firstNumber === "") return;
  operator = op;
  isSecond = true;
  updateResult(op)
}

function calc() {
  let x = Number(firstNumber);
  let y = Number(secondNumber);
  let result = 0;

  switch (operator) {
    case "+": result = x + y; break;
    case "-": result = x - y; break;
    case "x": result = x * y; break;
    case "÷": 
      result = y !== 0 ? x / y : "Error"; 
      break;
  }
  removeCalc()
  updateResult(result);

  
  firstNumber = result.toString();
  secondNumber = "";
  operator = "";
  isSecond = false;
}

function removeCalc() {
  firstNumber = "";
  secondNumber = "";
  operator = "";
  isSecond = false;
  updateResult(0);
}

document.querySelectorAll("button").forEach(buttons => {
  buttons.addEventListener('click', () => {
    const value = buttons.textContent;

    if (!isNaN(value)) {
      pressNum(value);
    } else if (["+", "-", "x", "÷"].includes(value)) {
      Operator(value);
    } else if (value === "=") {
      calc();
    } else if (value === "C") {
      removeCalc();
    }
  });
});
