const express = require("express");

const app = express();

app.get("/mult", (req, res) => {
  const op1 = req.query["op1"];
  const op2 = req.query["op2"];

  const mult = Number(op1) * Number(op2);

  res.send({
    message: `${op1} * ${op2} = ${mult}`,
    status: 200,
  });
});

app.listen(4000);
