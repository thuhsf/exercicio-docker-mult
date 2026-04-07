const express = require("express");

const app = express();

app.get("/calc", (req, res) => {
  res.send({
    message: "Calc está funcionando!",
    status: 200,
  });
});

app.listen(4000);
