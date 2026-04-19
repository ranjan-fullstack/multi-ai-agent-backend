const { orchestrator } = require("../services/orchestrator");

const generatePortfolio = async (req, res) => {
  try {
    const { skills, experience, targetRole, jobDescription } = req.body;

    if (!skills || !targetRole) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = await orchestrator({
      skills,
      experience,
      targetRole,
      jobDescription,
    });

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { generatePortfolio };