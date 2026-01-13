
require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const whatsapp = require("./whatsapp");
const config = require("./config");
const knowledge = require("./knowledge");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/webhook", whatsapp.verify);
app.post("/webhook", whatsapp.receive);

app.post("/api/config", config.saveConfig);
app.post("/api/knowledge", knowledge.saveKnowledge);

app.get("/", (req, res) => {
  res.send("WhatsApp AI Backend READY");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
