const express = require("express");
const { generatePortfolio } = require("../controllers/aiController");

const router = express.Router();

router.post("/generate", generatePortfolio);

module.exports = router;