function add(num1, num2){
  return num1+num2;
}

function subtract(num1, num2){
  return num1-num2;
}

function multiply(num1, num2){
  return num1*num2;
}

function divide(num1, num2){
  return num1/num2;
}

function operate(num1, num2, operator){
  switch(operator){
    case ADD:
      return add(num1, num2);
    case SUBTRACT: 
      return subtract(num1, num2);
    case MULTIPLY:
      return multiply(num1, num2);
    case DIVIDE:
      return divide(num1, num2);
  }
}

const ADD = 0;
const SUBTRACT = 1;
const MULTIPLY = 2;
const DIVIDE = 3;