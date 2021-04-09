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

    isBoardFull() {
        let emptySpace = false;
        this.board.forEach((row) => {
            row.forEach((column) => {
                if (column === "-") {
                    emptySpace = true;
                }
            });
        });

        return !emptySpace;
    }

    isWinningState(row) {
        let emptyState = false;
        row.forEach((item) => {
            if (item === "-") {
                emptyState = true;
            }
        });

        if (!emptyState && row[0] === row[1] && row[1] === row[2]) {
            return true;
        }
    }

    isGameWon() {
        // There are 8 winning states
        // each row (3)
        // each column (3)
        // each diagonal (3)

        for (let i = 0; i < this.board.length; i++) {
            // test row i
            if (this.isWinningState(this.board[i])) {
                return true;
            }

            // test column i
            if (
                this.isWinningState([
                    this.board[0][i],
                    this.board[1][i],
                    this.board[2][i]
                ])
            ) {
                return true;
            }
        }

        //test diagonal 1
        if (
            this.isWinningState([
                this.board[0][0],
                this.board[1][1],
                this.board[2][2]
            ])
        ) {
            return true;
        }

        //test diagonal 1
        if (
            this.isWinningState([
                this.board[0][2],
                this.board[1][1],
                this.board[2][0]
            ])
        ) {
            return true;
        }
    }
}

module.exports.TicTacToe = TicTacToe;
module.exports.Player = Player;
