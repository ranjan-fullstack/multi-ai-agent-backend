const { callAI } = require("../aiService");
const { SYSTEM_PROMPT, buildProjectPrompt } = require("../../config/prompts");

const projectAgent = async (input) => {
  const prompt = buildProjectPrompt(input);

  return await callAI(SYSTEM_PROMPT, prompt);
};

module.exports = { projectAgent };
