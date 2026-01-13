
const axios = require("axios");
const knowledge = require("./knowledge");

exports.ask = async (question, apiKey) => {
  const rules = knowledge.getKnowledge();
  let context = "استخدم البيانات التالية فقط:\n";
  rules.forEach(r => context += `${r.question}: ${r.answer}\n`);
  context += `\nسؤال المستخدم: ${question}`;

  const res = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
    { contents: [{ parts: [{ text: context }] }] }
  );

  return res.data.candidates[0].content.parts[0].text;
};
