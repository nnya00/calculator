const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

let firstNumber = null;
let operator = null;
let calculationFinished = false;
let waitingforNumber = false;

function calculate(a, b, op) {
    if (op === "+") {
        return a + b;
    } else if (op === "-") {
        return a - b;
    } else if (op === "*") {
        return a * b;
    } else if (op === "/") {
        if (b === 0) {
            return "Error";
        }
        return a / b;
    }
}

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

            waitingforNumber = false;

        } else if (value === "AC") {
            display.value = "0";
            firstNumber = null;
            operator = null;
            calculationFinished = false;

            waitingforNumber = false;

        } else if (value === ".") {
            if (calculationFinished) {
                display.value = "0.";
                calculationFinished = false;

            } 
            
            if (!display.value.includes(".")) {
                display.value += ".";
            }

            waitingforNumber = false;
            
        } else if (value === "%") {
            display.value = Number(display.value) / 100;

            waitingforNumber = false;

        } else if (value === "+/-") {
            display.value = Number(display.value) * -1;

            waitingforNumber = false;

        } else if (value === "+" || value === "-" || value === "*" || value === "/") {
            if (waitingforNumber) {
                operator = value;
                return;
            }

            if (firstNumber !== null && operator !== null) {
                let result = calculate(firstNumber, Number(display.value), operator);

                if (result === "Error" || !Number.isFinite(result)) {
                    display.value = "Error";
                    firstNumber = null;
                    operator = null;
                    calculationFinished = true;
                    waitingforNumber = false;
                    return;
                }

                firstNumber = Number(result.toPrecision(12));
            } else {
                firstNumber = Number(display.value);
            }

            operator = value;
            display.value = "0";
            calculationFinished = false;
            waitingforNumber = true;

        } else if (value === "=") {
            if (operator && firstNumber !== null) {
                let secondNumber = Number(display.value);


                let result = calculate(firstNumber, secondNumber, operator);

                if (result === "Error" || !Number.isFinite(result)) {
                    display.value = "Error";
                } else {
                    display.value = Number(result.toPrecision(12))
                }

                firstNumber = null;
                operator = null;
                calculationFinished = true;
                waitingforNumber = false;

            }
        }
    });
});

document.addEventListener('keydown', (event) => {
    let key = event.key;
    if (key === "Enter") {
    key = "=";
    } else if (key === "Escape") {
        key = "AC";
    }

    buttons.forEach(button => {
        if (button.textContent === key) {
            button.click();
            event.preventDefault();
        }
    });
});



