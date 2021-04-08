const { test, expect } = require("@jest/globals");
const ticTacToe = require("./ticTacToe");

describe("Tic Tac Toe Player Validation", () => {
    test("Creating a player and returing info", () => {
        const testName = "test name";
        const testSymbol = "X";
        const player = new ticTacToe.Player(testName, testSymbol);

        expect(player.name).toEqual(testName);
        expect(player.symbol).toEqual(testSymbol);
    });
});

describe("Tic Tac Toe Validation", () => {
    test("Board Can Be Created", () => {
        const ticTacToeGame = new ticTacToe.TicTacToe();

        let expectedString = "- , - , -\n- , - , -\n- , - , -\n";
        expect(ticTacToeGame.boardToString()).toEqual(expectedString);
    });

    test("Players and input first move", () => {
        const ticTacToeGame = new ticTacToe.TicTacToe();

        let player = ticTacToeGame.getCurrentPlayer();
        expect(player.name).toEqual("Player1");
        expect(player.symbol).toEqual("X");

        ticTacToeGame.inputMove("1 1");

        let expectedString = "- , - , -\n- , X , -\n- , - , -\n";
        expect(ticTacToeGame.boardToString()).toEqual(expectedString);

        player = ticTacToeGame.getCurrentPlayer();
        expect(player.name).toEqual("Player2");
        expect(player.symbol).toEqual("O");
        ticTacToeGame.inputMove("0 0");

        expectedString = "O , - , -\n- , X , -\n- , - , -\n";
        expect(ticTacToeGame.boardToString()).toEqual(expectedString);
    });
});
