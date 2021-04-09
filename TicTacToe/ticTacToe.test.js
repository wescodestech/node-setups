const { test, expect, beforeEach } = require("@jest/globals");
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
    let ticTacToeGame;
    beforeEach(() => {
        ticTacToeGame = new ticTacToe.TicTacToe();
    });

    test("Board Can Be Created", () => {
        let expectedString = "- , - , -\n- , - , -\n- , - , -\n";
        expect(ticTacToeGame.boardToString()).toEqual(expectedString);
    });

    test("Players and input first move", () => {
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

    test("Verify Winning State", () => {
        let winningState = ["X", "X", "X"];
        expect(ticTacToeGame.isWinningState(winningState)).toBe(true);

        winningState = ["O", "O", "O"];
        expect(ticTacToeGame.isWinningState(winningState)).toBe(true);
    });

    test("Verify non-winning states", () => {
        let losingState = ["O", "X", "X"];
        expect(ticTacToeGame.isWinningState(losingState)).toBeFalsy();

        losingState = ["X", "X", "-"];
        expect(ticTacToeGame.isWinningState(losingState)).toBeFalsy();
    });

    test("Verify Full Board", () => {
        ticTacToeGame.inputMove("0 1");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("0 0");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("0 2");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("1 1");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("1 0");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("1 2");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("2 1");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("2 0");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("2 2");
        expect(ticTacToeGame.isBoardFull()).toBe(true);

        expect(ticTacToeGame.isGameWon()).toBeFalsy();
    });

    test("Complete Game", () => {
        ticTacToeGame.inputMove("0 0");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("1 0");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("0 2");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("1 1");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        ticTacToeGame.inputMove("0 1");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        expect(ticTacToeGame.isGameWon()).toBe(true);
    });

    test("Verify Winner", () => {
        let player = ticTacToeGame.getCurrentPlayer();
        ticTacToeGame.inputMove("0 0");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        player = ticTacToeGame.getCurrentPlayer();
        ticTacToeGame.inputMove("1 0");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        player = ticTacToeGame.getCurrentPlayer();
        ticTacToeGame.inputMove("0 2");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        player = ticTacToeGame.getCurrentPlayer();
        ticTacToeGame.inputMove("1 1");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();

        player = ticTacToeGame.getCurrentPlayer();
        ticTacToeGame.inputMove("0 1");
        expect(ticTacToeGame.isBoardFull()).toBeFalsy();
        expect(ticTacToeGame.isGameWon()).toBe(true);
        expect(player.name).toBe("Player1");
    });
});
