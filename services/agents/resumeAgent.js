const { callAI } = require("../aiService");
const { SYSTEM_PROMPT, buildResumePrompt } = require("../../config/prompts");

const resumeAgent = async (input) => {
  const prompt = buildResumePrompt(input);

  return await callAI(SYSTEM_PROMPT, prompt);
};

module.exports = { resumeAgent };
