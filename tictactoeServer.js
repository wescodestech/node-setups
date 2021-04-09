const express = require("express");

const app = express();
app.use(
    express.urlencoded({
        extended: true
    })
);

app.use(express.json());

const port = 3000;

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.post("/test/:testId", (req, res) => {
    res.send({
        page: req.query.page,
        limit: req.query.limit,
        ...req.body,
        ...req.params
    });
});

// Tic Tac Toe API
const ticTacToe = require("./TicTacToe/ticTacToe").TicTacToe;
const uuid = require("uuid").v4;
let games = new Map();

app.get("/tictactoe/new", (req, res) => {
    const id = uuid();
    const game = new ticTacToe();
    games.set(id, game);

    res.send({
        id: id,
        player: game.getCurrentPlayer(),
        board: game.boardToString()
    });
});

app.post("/tictactoe/:id/move", (req, res) => {
    const player = games.get(req.params.id).getCurrentPlayer();
    games.get(req.params.id).inputMove(`${req.body.x} ${req.body.y}`);

    const gameWon = games.get(req.params.id).isGameWon();
    res.send({
        id: req.params.id,
        player: games.get(req.params.id).getCurrentPlayer(),
        board: games.get(req.params.id).boardToString(),
        gameWon: gameWon,
        gameFull: games.get(req.params.id).isBoardFull(),
        winner: gameWon ? player.name : undefined
    });
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});
