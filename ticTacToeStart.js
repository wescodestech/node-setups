const ticTacToe = require("./TicTacToe/ticTacToe").TicTacToe;
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function promptUser(question) {
    return new Promise((resolve, reject) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function run() {
    const game = new ticTacToe();

    console.log("Welcome! Here is your board:\n");
    console.log(game.boardToString());

    // let first player make a move
    let currentPlayer = game.getCurrentPlayer();
    let move = await promptUser(
        `${currentPlayer.name} (${currentPlayer.symbol}) where would you like to move?`
    );
    game.inputMove(move);
    console.log(game.boardToString());

    // let second player make a move
    currentPlayer = game.getCurrentPlayer();
    move = await promptUser(
        `${currentPlayer.name} (${currentPlayer.symbol}) where would you like to move?`
    );
    game.inputMove(move);
    console.log(game.boardToString());

    rl.close();
}

run();
