
const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "data", "config.json");

exports.saveConfig = (req, res) => {
  fs.writeFileSync(file, JSON.stringify(req.body, null, 2));
  res.json({ success: true, message: "Config saved" });
};

exports.getConfig = () => {
  if (!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file));
};
