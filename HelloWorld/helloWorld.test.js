const calc = require("./helloWorld");

describe("Hello World Tests", () => {
    test("Process Input Validation", () => {
        var input = "4.5 5.25 +";

        var output = { numbers: ["4.5", "5.25"], operators: ["+"] };

        var testValues = calc.processInput(input);
        expect(testValues.numbers).toBeTruthy();
        expect(testValues.numbers.length).toBe(2);
        expect(testValues.numbers[0]).toBe(output.numbers[0]);
        expect(testValues.numbers[1]).toBe(output.numbers[1]);
        expect(testValues.operators[0]).toBe(output.operators[0]);
    });

    test("Perform calcuations", () => {
        var numbers = ["4.5", "5.25"];
        var operators = ["+"];
        var output = 9.75;

        expect(calc.performCalcuation(numbers, operators)).toEqual(output);
    });

    test("Simple Postfix Notation Addition", () => {
        var input = "4.5 5.25 +";
        var output = "9.75";

        expect(calc.calculate(input)).toEqual(output);
    });

    test("Simple Postfix Notation Subtraction", () => {
        var input = "4.5 5.25 -";
        var output = "-0.75";

        expect(calc.calculate(input)).toEqual(output);
    });

    test("Simple Postfix Notation Multiplication", () => {
        var input = "8 6.5 *";
        var output = "52";

        expect(calc.calculate(input)).toEqual(output);
    });

    test("Simple Postfix Notation Division", () => {
        var input = "50 2 /";
        var output = "25";

        expect(calc.calculate(input)).toEqual(output);
    });
});
