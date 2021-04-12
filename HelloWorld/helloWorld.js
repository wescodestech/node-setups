function processInput(input) {
    var numbers = [];
    var operators = [];

    var elements = input.split(" ");

    for (var i = 0; i < elements.length; i++) {
        switch (elements[i]) {
            case "+":
                operators.push(elements[i]);
                break;
            case "-":
                operators.push(elements[i]);
                break;
            case "*":
                operators.push(elements[i]);
                break;
            case "/":
                operators.push(elements[i]);
                break;
            default:
                numbers.push(elements[i]);
        }
    }

    return { numbers: numbers, operators: operators };
}

function performCalcuation(numbers, operators) {
    for (var i = 0; i < operators.length; i++) {
        var operator = operators[i];
        var number1 = Number(numbers.pop());
        var number2 = Number(numbers.pop());

        var calcuatedValue;
        switch (operator) {
            case "+":
                calcuatedValue = number1 + number2;
                break;
            case "-":
                calcuatedValue = number2 - number1;
                break;
            case "*":
                calcuatedValue = number1 * number2;
                break;
            case "/":
                calcuatedValue = number2 / number1;
                break;
        }

        numbers.push(calcuatedValue);
    }

    return numbers[0];
}

function calculate(input) {
    var processedInput = processInput(input);
    var value = performCalcuation(
        processedInput.numbers,
        processedInput.operators
    );

    return value.toString();
}

module.exports.calculate = calculate;
module.exports.processInput = processInput;
module.exports.performCalcuation = performCalcuation;
