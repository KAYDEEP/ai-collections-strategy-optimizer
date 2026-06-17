// Next-best-action recommendation engine

function calculateDaysSince(dateString) {
  if (!dateString) return 999; // Very old or no contact
  const lastContact = new Date(dateString);
  const today = new Date("2026-06-17"); // Mock current date from assignment
  const diffTime = Math.abs(today - lastContact);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

function getBestContactTime(borrower) {
  // Analyze response history for timing patterns
  const responses = borrower.responseHistory.filter((r) => r.responded);

  if (responses.length === 0) return "morning"; // default

  // Simple heuristic: check preferred channel success
  const channelSuccess = {};
  responses.forEach((r) => {
    channelSuccess[r.channel] = (channelSuccess[r.channel] || 0) + 1;
  });

  // Return timing based on most successful channel
  const bestChannel = Object.keys(channelSuccess).reduce((a, b) =>
    channelSuccess[a] > channelSuccess[b] ? a : b
  );

  // SMS/Email typically better in morning, calls in afternoon
  if (bestChannel === "sms" || bestChannel === "email") {
    return "morning";
  } else if (bestChannel === "call") {
    return "afternoon";
  }

  return "morning";
}

function recommendAction(borrower, segment) {
  const daysSinceLastContact = calculateDaysSince(borrower.lastContactDate);
  const bestTiming = getBestContactTime(borrower);

  switch (segment) {
    case "Willing but Delayed":
      if (daysSinceLastContact > 7) {
        return {
          action: "SMS Reminder",
          channel: borrower.preferredChannel || "sms",
          timing: "morning",
          priority: "low",
          reasoning:
            "Good payment history suggests gentle reminder will be effective",
          estimatedCost: "$0.02 (SMS)",
        };
      }
      return {
        action: "Payment Plan Offer",
        channel: "email",
        timing: "evening",
        priority: "medium",
        reasoning: "Recent contact suggests borrower is engaged but needs flexibility",
        estimatedCost: "$0 (automated email)",
      };

    case "Habitual Late Payer":
      return {
        action: "Agent Call",
        channel: "call",
        timing: "afternoon",
        priority: "medium",
        reasoning:
          "Pattern of broken promises requires personal touch and negotiation",
        estimatedCost: "$5-8 (agent time)",
        specialInstructions:
          "Agent should reference payment history and set clear consequences",
      };

    case "Hardship Case":
      return {
        action: "Hardship Support",
        channel: "email",
        timing: "anytime",
        priority: "high",
        reasoning: "Documented hardship requires empathetic assistance program",
        estimatedCost: "$0 (automated routing)",
        specialInstructions:
          "Route to financial counselor - no pressure tactics",
      };

    case "Unresponsive":
      if (daysSinceLastContact > 14) {
        return {
          action: "Agent Call",
          channel: "call",
          timing: "evening",
          priority: "high",
          reasoning:
            "Multiple failed contacts require urgent direct phone outreach",
          estimatedCost: "$5-8 (agent time)",
          specialInstructions:
            "Try multiple times, different time slots. Consider skip tracing if no answer.",
        };
      }
      return {
        action: "Email",
        channel: "email",
        timing: bestTiming,
        priority: "medium",
        reasoning: "Recent contact attempt - try email with clear deadline",
        estimatedCost: "$0 (automated email)",
        specialInstructions: "Include clear deadline and consequences",
      };

    case "High-Risk Escalation":
      return {
        action: "Manual Review",
        channel: "internal",
        timing: "immediate",
        priority: "urgent",
        reasoning:
          "Severe delinquency with legal notices requires management review",
        estimatedCost: "$50-200 (legal review + potential litigation)",
        specialInstructions:
          "Review for legal escalation, settlement offer, or charge-off decision. Check compliance requirements.",
      };

    default:
      return {
        action: "SMS Reminder",
        channel: "sms",
        timing: "morning",
        priority: "low",
        reasoning: "Default action for uncategorized borrower",
        estimatedCost: "$0.02 (SMS)",
      };
  }
}

function estimateRecoveryProbability(borrower, segment) {
  // Simple heuristic-based recovery probability
  let baseProbability = 50;

  // Adjust by segment
  const segmentModifiers = {
    "Willing but Delayed": 25,
    "Habitual Late Payer": 10,
    "Hardship Case": -5,
    "Unresponsive": -20,
    "High-Risk Escalation": -30,
  };

  baseProbability += segmentModifiers[segment] || 0;

  // Adjust by response history
  const recentContacts = borrower.responseHistory.slice(-5);
  if (recentContacts.length > 0) {
    const responseRate =
      recentContacts.filter((c) => c.responded).length / recentContacts.length;
    baseProbability += responseRate * 20; // Up to +20% for good responders
  }

  // Adjust by broken promises
  baseProbability -= borrower.repaymentPromises * 5;

  // Adjust by DPD
  if (borrower.daysPastDue < 30) {
    baseProbability += 15;
  } else if (borrower.daysPastDue > 90) {
    baseProbability -= 15;
  }

  // Clamp between 5% and 95%
  return Math.max(5, Math.min(95, Math.round(baseProbability)));
}

module.exports = {
  recommendAction,
  getBestContactTime,
  estimateRecoveryProbability,
};
