const express = require("express");
const app = express();

app.get("/roll", (req, res) => {
  const zahl = Math.floor(Math.random() * 6) + 1;
  res.send("Du hast eine " + zahl + " gewürfelt!");
});

app.listen(3000, () => {
  console.log("Würfel-Server läuft auf Port 3000");
});