const express = require("express");
const router = express.Router();
const { getBorrowerById, getAllBorrowers } = require("../services/borrowers");
const { segmentBorrower } = require("../services/segmentation");
const {
  recommendAction,
  estimateRecoveryProbability,
} = require("../services/strategy-engine");

// Get recommendation for specific borrower
router.post("/", (req, res) => {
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
    const recoveryProbability = estimateRecoveryProbability(borrower, segment);

    res.json({
      borrower,
      segment,
      action,
      recoveryProbability,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in /recommend:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get all borrowers with segmentation
router.get("/all", (req, res) => {
  try {
    const borrowers = getAllBorrowers();
    const segmentedBorrowers = borrowers.map((borrower) => ({
      ...borrower,
      segment: segmentBorrower(borrower),
    }));

    res.json({
      borrowers: segmentedBorrowers,
      total: segmentedBorrowers.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in /recommend/all:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
