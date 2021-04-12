function processInput(input) {
    var numbers = [];

    var elements = input.split(" ");

    for (var i = 0; i < elements.length; i++) {
        var calcuatedValue;
        switch (elements[i]) {
            case "+":
                var number1 = Number(numbers.pop());
                var number2 = Number(numbers.pop());
                calcuatedValue = number2 + number1;
                numbers.push(calcuatedValue);
                break;
            case "-":
                var number1 = Number(numbers.pop());
                var number2 = Number(numbers.pop());
                calcuatedValue = number2 - number1;
                numbers.push(calcuatedValue);
                break;
            case "*":
                var number1 = Number(numbers.pop());
                var number2 = Number(numbers.pop());
                calcuatedValue = number2 * number1;
                numbers.push(calcuatedValue);
                break;
            case "/":
                var number1 = Number(numbers.pop());
                var number2 = Number(numbers.pop());
                calcuatedValue = number2 / number1;
                numbers.push(calcuatedValue);
                break;
            default:
                numbers.push(elements[i]);
        }
    }

    return numbers.pop();
}

function calculate(input) {
    var processedInput = processInput(input);

    return processedInput.toString();
}

module.exports.calculate = calculate;
module.exports.processInput = processInput;
// module.exports.performCalcuation = performCalcuation;
