const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

let firstNumber = null;
let operator = null;
let calculationFinished = false;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if (display.value == "Error" && isNaN(value) && value != "AC"){
            return;

        } else if (!isNaN(value)){
            if (display.value === "0" || display.value === "Error" || calculationFinished) {
                display.value = value;
                calculationFinished = false;
            } else {
                display.value += value;
            }

        } else if (value === "AC") {
            display.value = "0";
            firstNumber = null;
            operator = null;
            calculationFinished = false;

        } else if (value === ".") {
            if (!display.value.includes(".")) {
                display.value += ".";
                calculationFinished = false;
            }

            if (!display.value.includes(".")) {
                display.value += ".";
            }
            
        } else if (value === "%") {
            display.value = Number(display.value) / 100;

        } else if (value === "+/-") {
            display.value = Number(display.value) * -1;

        } else if (value === "+" || value === "-" || value === "*" || value === "/") {
            firstNumber = Number(display.value);
            operator = value;
            display.value = "0";
            calculationFinished = false;

        } else if (value === "=") {
            if (operator && firstNumber !== null) {
                let secondNumber = Number(display.value);
                let result;

                if (operator === "+") {
                    result = firstNumber + secondNumber;
                } else if (operator === "-") {
                    result = firstNumber - secondNumber;
                } else if (operator === "*") {
                    result = firstNumber * secondNumber;
                } else if (operator === "/") {
                    if (secondNumber === 0) {
                        result = "Error";
                    } else {
                        result = firstNumber / secondNumber;
                    }
                }

                if (result === "Error" || !Number.isFinite(result)) {
                    display.value = "Error";
                } else {
                    display.value = Number(result.toPrecision(12));
                }

                firstNumber = null;
                operator = null;
                calculationFinished = true;

            }
        }
    });
});