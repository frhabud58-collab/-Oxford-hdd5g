
const axios = require("axios");
const ai = require("./ai");
const configStore = require("./config");

exports.verify = (req, res) => {
  const cfg = configStore.getConfig();
  if (req.query["hub.verify_token"] === cfg.VERIFY_TOKEN)
    return res.send(req.query["hub.challenge"]);
  res.sendStatus(403);
};

exports.receive = async (req, res) => {
  const msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (!msg) return res.sendStatus(200);

  const cfg = configStore.getConfig();
  const reply = await ai.ask(msg.text.body, cfg.GEMINI_API_KEY);

  await axios.post(
    `https://graph.facebook.com/v18.0/${cfg.PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to: msg.from,
      text: { body: reply }
    },
    {
      headers: { Authorization: `Bearer ${cfg.META_ACCESS_TOKEN}` }
    }
  );

  res.sendStatus(200);
};
