const { test, expect } = require("@jest/globals");
const ticTacToe = require("./ticTacToe");

describe("Tic Tac Toe Validation", () => {
    test("Board Can Be Created", () => {
        const ticTacToeGame = new ticTacToe.TicTacToe();

        expectedString = "- , - , -\n- , - , -\n- , - , -\n";
        expect(ticTacToeGame.boardToString()).toEqual(expectedString);
    });
});
