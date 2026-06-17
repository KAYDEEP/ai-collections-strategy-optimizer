const express = require("express");
const router = express.Router();
const { getBorrowerById } = require("../services/borrowers");
const {
  segmentBorrower,
  explainSegmentation,
} = require("../services/segmentation");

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
    const reasons = explainSegmentation(borrower, segment);

    res.json({
      segment,
      reasons,
      borrower: {
        id: borrower.id,
        name: borrower.name,
        daysPastDue: borrower.daysPastDue,
        overdueAmount: borrower.overdueAmount,
        originalLoanAmount: borrower.originalLoanAmount,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in /explain:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
