
const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "data", "knowledge.json");

exports.saveKnowledge = (req, res) => {
  fs.writeFileSync(file, JSON.stringify(req.body, null, 2));
  res.json({ success: true });
};

exports.getKnowledge = () => {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file));
};
