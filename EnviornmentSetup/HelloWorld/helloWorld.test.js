import {helloWorld} from "./helloWorld";

describe("Hello World Tests", () => {
    test ("Returns Uppercase", () => {
        var input = "my test string";
        var expected = "MY TEST STRING"

        expect(helloWorld(input)).toEqual(expected)
    })
})