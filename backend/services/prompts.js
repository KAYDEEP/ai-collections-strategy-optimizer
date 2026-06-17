// Prompt templates for LLM message generation

function buildMessagePrompt(borrower, action, segment) {
  const context = `You are a collections assistant for a fintech lending platform. Generate a respectful, empathetic communication message.

BORROWER CONTEXT:
- Name: ${borrower.name}
- Days past due: ${borrower.daysPastDue} days
- Overdue amount: $${borrower.overdueAmount}
- Original loan: $${borrower.originalLoanAmount}
- Segment: ${segment}
- Recommended action: ${action.action}
- Preferred channel: ${action.channel}

TONE REQUIREMENTS:
- Respectful and non-threatening
- Empathetic to financial difficulties
- Clear about next steps
- No aggressive or harassing language
- Compliant with FDCPA (Fair Debt Collection Practices Act)
- Professional but human
- Use first name only

OUTPUT FORMAT:
${getFormatGuidance(action.channel)}

${getSegmentGuidance(segment)}

Generate ONLY the message content. Do not include any preamble, explanation, or labels like "SMS:" or "Email:". Start directly with the message text.`;

  return context.trim();
}

function getFormatGuidance(channel) {
  switch (channel) {
    case "sms":
      return "- SMS format: Maximum 160 characters\n- Start with 'Hi [Name],' or similar brief greeting\n- Include clear call-to-action";
    case "email":
      return "- Email format: Subject line on first line (Subject: ...), then body (2-3 short paragraphs)\n- Use professional email structure\n- Include contact information";
    case "call":
      return "- Call script format: 3-4 brief talking points\n- Numbered list format\n- Include greeting and closing";
    default:
      return "- Keep message clear and concise\n- Include call-to-action";
  }
}

function getSegmentGuidance(segment) {
  switch (segment) {
    case "Willing but Delayed":
      return `GUIDANCE FOR "${segment}":
- Assume good faith and temporary difficulty
- Gentle reminder tone
- Offer payment plan as helpful option
- Express understanding and support
- Keep tone light and non-judgmental`;

    case "Hardship Case":
      return `GUIDANCE FOR "${segment}":
- Lead with empathy and understanding
- Mention hardship assistance programs
- NO pressure or urgency
- Offer to work together on solutions
- Acknowledge their difficult situation
- Provide direct contact to financial counselor`;

    case "Habitual Late Payer":
      return `GUIDANCE FOR "${segment}":
- Firm but fair tone
- Reference payment history briefly
- Emphasize consequences of continued non-payment
- Offer payment plan but set clear expectations
- Professional, not harsh`;

    case "Unresponsive":
      return `GUIDANCE FOR "${segment}":
- Urgent but respectful tone
- Mention multiple failed contact attempts
- Clear deadline for response (e.g., 3-5 business days)
- List multiple contact methods
- State consequences of non-response
- Keep it factual, not emotional`;

    case "High-Risk Escalation":
      return `GUIDANCE FOR "${segment}":
- Formal, official language
- Mention potential legal action as possibility
- Offer settlement discussion as alternative
- Reference legal notices if applicable
- Include compliance language
- Provide clear deadline and next steps`;

    default:
      return "GUIDANCE: Keep message respectful, clear, and compliant with debt collection regulations.";
  }
}

module.exports = {
  buildMessagePrompt,
};
