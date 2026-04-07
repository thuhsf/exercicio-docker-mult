const express = require("express");

const app = express();

app.get("/ping", (req, res) => {
  res.send({
    message: "Pong!",
    status: 200,
  });
});

app.listen(4000);
