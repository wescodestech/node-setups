const ticTacToe = require("./TicTacToe/ticTacToe").TicTacToe;

const game = new ticTacToe();

console.log("Welcome! Here is your board:\n");
console.log(game.boardToString());
