const calc = require("./helloWorld");

describe("Hello World Tests", () => {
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

    test("Multiple Operands Test", () => {
        var input = "3.5 2 + 4.25 4 * -";
        var output = "-11.5";

        expect(calc.calculate(input)).toEqual(output);
    });
});
