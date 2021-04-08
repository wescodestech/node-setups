class Player {
    name = "";
    symbol = "";
    constructor(name, symbol) {
        this.name = name;
        this.symbol = symbol;
    }

    get name() {
        return this.name;
    }

    get symbol() {
        return this.symbol;
    }
}

class TicTacToe {
    board = [];
    players = [];
    move = 0;
    constructor() {
        this.board = [
            ["-", "-", "-"],
            ["-", "-", "-"],
            ["-", "-", "-"]
        ];
        this.players = [new Player("Player1", "X"), new Player("Player2", "O")];
        this.move = 0;
    }

    boardToString() {
        let output = "";
        this.board.forEach((row) => {
            output = output.concat(`${row[0]} , ${row[1]} , ${row[2]}\n`);
        });

        return output;
    }

    getCurrentPlayer() {
        return this.players[this.move % 2];
    }

    inputMove(coordinates) {
        const splitCoordinates = coordinates.split(" ");
        const x = splitCoordinates[0];
        const y = splitCoordinates[1];

        this.board[x][y] = this.getCurrentPlayer().symbol;

        this.move++;
    }
}

module.exports.TicTacToe = TicTacToe;
module.exports.Player = Player;
