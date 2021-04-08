class TicTacToe {
    board = [];
    constructor() {
        this.board = [
            ["-", "-", "-"],
            ["-", "-", "-"],
            ["-", "-", "-"]
        ];
    }

    boardToString() {
        let output = "";
        this.board.forEach((row) => {
            output = output.concat(`${row[0]} , ${row[1]} , ${row[2]}\n`);
        });

        return output;
    }
}

module.exports.TicTacToe = TicTacToe;
