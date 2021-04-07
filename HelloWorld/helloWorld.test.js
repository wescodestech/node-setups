const hw = require("./helloWorld");

describe("Hello World Tests", () => {
    test("Returns Uppercase", () => {
        var input = "my test string";
        var expected = "MY TEST STRING";

        expect(hw.helloWorld(input)).toEqual(expected);
    });
});
