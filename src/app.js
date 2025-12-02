const express = require("express");
const app = express();

app.get("/ping", (req, res) => res.json({ msg: "pong" }));
app.get("/hello", (req, res) => res.json({ msg: "hello world" }));
app.get("/sum", (req, res) => res.json({ result: 2 + 2 }));

module.exports = app;