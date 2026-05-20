const display = document.getElementById('display');
const buttons = Array.from(document.getElementsByClassName('button'));
let currentInput = '';
let operator = '';
let firstOperand = null;

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.innerText;

        if (value === 'C') {
            clear();
        } else if (value === '=') {
            calculate();
        } else if (['+', '-', '*', '/'].includes(value)) {
            setOperator(value);
        } else {
            appendToInput(value);
        }
    });
});

function appendToInput(value) {
    currentInput += value;
    updateDisplay(currentInput);
}

function setOperator(value) {
    if (currentInput === '') return;
    if (firstOperand === null) {
        firstOperand = parseFloat(currentInput);
    } else {
        calculate();
    }
    operator = value;
    currentInput = '';
}

function calculate() {
    if (firstOperand === null || currentInput === '') return;
    const secondOperand = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+':
            result = firstOperand + secondOperand;
            break;
        case '-':
            result = firstOperand - secondOperand;
            break;
        case '*':
            result = firstOperand * secondOperand;
            break;
        case '/':
            result = firstOperand / secondOperand;
            break;
        default:
            return;
    }

    updateDisplay(result);
    currentInput = '';
    firstOperand = result;
    operator = '';
}

function clear() {
    currentInput = '';
    firstOperand = null;
    operator = '';
    updateDisplay('');
}

function updateDisplay(value) {
    display.innerText = value;
}