// Borrower segmentation logic

function segmentBorrower(borrower) {
  // High-Risk Escalation - highest priority
  if (borrower.daysPastDue > 120 || borrower.legalNoticesSent > 0) {
    return "High-Risk Escalation";
  }

  // Hardship Case - prioritize empathy
  if (borrower.hardshipIndicators.length > 0) {
    return "Hardship Case";
  }

  // Unresponsive - multiple failed contact attempts
  const recentContacts = borrower.responseHistory.slice(-5);
  if (recentContacts.length > 0) {
    const responseRate =
      recentContacts.filter((c) => c.responded).length / recentContacts.length;
    if (responseRate < 0.2 && borrower.daysPastDue > 60) {
      return "Unresponsive";
    }
  }

  // Habitual Late Payer - pattern of lateness with broken promises
  if (
    borrower.priorPaymentBehavior === "frequently-late" &&
    borrower.repaymentPromises > 2
  ) {
    return "Habitual Late Payer";
  }

  // Willing but Delayed - default for good actors
  return "Willing but Delayed";
}

function explainSegmentation(borrower, segment) {
  const reasons = [];

  // Add DPD context
  if (borrower.daysPastDue > 120) {
    reasons.push(
      `Account is ${borrower.daysPastDue} days past due (severe delinquency)`
    );
  } else if (borrower.daysPastDue > 60) {
    reasons.push(
      `Account is ${borrower.daysPastDue} days past due (significant delinquency)`
    );
  } else if (borrower.daysPastDue > 30) {
    reasons.push(`Account is ${borrower.daysPastDue} days past due`);
  } else {
    reasons.push(
      `Account is ${borrower.daysPastDue} days past due (early delinquency)`
    );
  }

  // Legal notices
  if (borrower.legalNoticesSent > 0) {
    reasons.push(
      `${borrower.legalNoticesSent} legal notice(s) already sent - requires immediate attention`
    );
  }

  // Hardship indicators
  if (borrower.hardshipIndicators.length > 0) {
    const hardshipList = borrower.hardshipIndicators
      .map((h) => h.replace(/-/g, " "))
      .join(", ");
    reasons.push(`Documented hardship: ${hardshipList}`);
  }

  // Response history analysis
  const recentContacts = borrower.responseHistory.slice(-5);
  if (recentContacts.length > 0) {
    const respondedCount = recentContacts.filter((c) => c.responded).length;
    const responseRate = (respondedCount / recentContacts.length) * 100;

    if (responseRate === 0) {
      reasons.push(
        `Did not respond to any of the last ${recentContacts.length} contact attempts`
      );
    } else if (responseRate < 20) {
      reasons.push(
        `Very low response rate: responded to ${respondedCount} of last ${recentContacts.length} contacts (${Math.round(responseRate)}%)`
      );
    } else if (responseRate < 50) {
      reasons.push(
        `Low response rate: responded to ${respondedCount} of last ${recentContacts.length} contacts (${Math.round(responseRate)}%)`
      );
    } else if (responseRate >= 80) {
      reasons.push(
        `Good response rate: responded to ${respondedCount} of last ${recentContacts.length} contacts (${Math.round(responseRate)}%)`
      );
    }
  }

  // Payment behavior
  const behaviorMap = {
    "on-time": "historically pays on time",
    "occasional-late": "occasionally late on payments",
    "frequently-late": "frequently late on payments",
    "never-paid": "has never made a payment",
  };

  if (borrower.priorPaymentBehavior) {
    reasons.push(
      `Borrower ${behaviorMap[borrower.priorPaymentBehavior] || "has mixed payment history"}`
    );
  }

  // Broken promises
  if (borrower.repaymentPromises > 5) {
    reasons.push(
      `${borrower.repaymentPromises} broken repayment promises - very concerning pattern`
    );
  } else if (borrower.repaymentPromises > 2) {
    reasons.push(
      `${borrower.repaymentPromises} broken repayment promises - concerning pattern`
    );
  } else if (borrower.repaymentPromises > 0) {
    reasons.push(`${borrower.repaymentPromises} broken repayment promise(s)`);
  }

  // Escalation history
  if (borrower.escalationCount > 3) {
    reasons.push(
      `Account escalated to management ${borrower.escalationCount} times`
    );
  } else if (borrower.escalationCount > 0) {
    reasons.push(`Account escalated ${borrower.escalationCount} time(s)`);
  }

  // Add segment-specific context
  if (segment === "Willing but Delayed" && reasons.length < 3) {
    reasons.push(
      "No major red flags - likely temporary financial difficulty"
    );
  }

  return reasons;
}

module.exports = {
  segmentBorrower,
  explainSegmentation,
};
