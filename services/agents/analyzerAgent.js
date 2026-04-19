const { callAI } = require("../aiService");
const { SYSTEM_PROMPT, buildAnalyzerPrompt } = require("../../config/prompts");

const analyzerAgent = async (input) => {
  const prompt = buildAnalyzerPrompt(input);

  return await callAI(SYSTEM_PROMPT, prompt);
};

module.exports = { analyzerAgent };
