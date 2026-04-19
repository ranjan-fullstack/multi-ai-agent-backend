const { projectAgent } = require("./agents/projectAgent");
const { resumeAgent } = require("./agents/resumeAgent");
const { analyzerAgent } = require("./agents/analyzerAgent");

const orchestrator = async (input) => {
  try {
    const projects = await projectAgent(input);

    const enrichedInput = {
      ...input,
      projects,
    };

    const [resume, analysis] = await Promise.all([
      resumeAgent(enrichedInput),
      analyzerAgent(enrichedInput),
    ]);

    return {
      projects,
      resume,
      analysis,
    };
  } catch (error) {
    console.error("Orchestrator Error:", error.message);
    throw new Error("Failed to process AI agents");
  }
};

module.exports = { orchestrator };
