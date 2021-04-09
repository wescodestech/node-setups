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

    while (!game.isGameWon() && !game.isBoardFull()) {
        // let first player make a move
        let currentPlayer = game.getCurrentPlayer();
        let move = await promptUser(
            `${currentPlayer.name} (${currentPlayer.symbol}) where would you like to move?`
        );
        game.inputMove(move);
        console.log(game.boardToString());

        if (game.isGameWon()) {
            console.log(`${currentPlayer.name} WINS!`);
        } else if (game.isBoardFull()) {
            console.log(`No Winner!`);
        }
    }

    rl.close();
}

run();
