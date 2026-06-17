const express = require("express");
const router = express.Router();
const { getBorrowerById } = require("../services/borrowers");
const { segmentBorrower } = require("../services/segmentation");
const { recommendAction } = require("../services/strategy-engine");
const { queryLLM } = require("../services/llm-client");
const { buildMessagePrompt } = require("../services/prompts");

router.post("/", async (req, res) => {
  try {
    const { borrowerId } = req.body;

    if (!borrowerId) {
      return res.status(400).json({ error: "borrowerId is required" });
    }

    const borrower = getBorrowerById(borrowerId);
    if (!borrower) {
      return res.status(404).json({ error: "Borrower not found" });
    }

    const segment = segmentBorrower(borrower);
    const action = recommendAction(borrower, segment);

    // Build prompt for LLM
    const prompt = buildMessagePrompt(borrower, action, segment);

    console.log("Generating message for:", {
      borrowerId: borrower.id,
      borrowerName: borrower.name,
      segment,
      action: action.action,
    });

    // Query LLM
    const generatedMessage = await queryLLM(prompt);

    res.json({
      message: generatedMessage,
      action,
      segment,
      borrower: {
        id: borrower.id,
        name: borrower.name,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in /generate-message:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
