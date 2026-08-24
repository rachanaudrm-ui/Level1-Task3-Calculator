const display = document.getElementById("display");

function appendValue(value) {

    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {

    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = "0";
    }
}

function calculate() {

    try {

        let expression = display.value;

        if (expression === "") {
            display.value = "0";
            return;
        }

        expression = expression.replace(
            /(\d+(?:\.\d+)?)%/g,
            "($1/100)"
        );

        let result = eval(expression);

        if (result === Infinity || result === -Infinity) {
            display.value = "Cannot divide by zero";
        } else {
            display.value = result;
        }

    } catch (error) {

        display.value = "Error";

    }
}