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

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});
