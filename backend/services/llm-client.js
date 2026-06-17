// LLM API client wrapper

const axios = require("axios");

const LLM_API_URL =
  "https://llm-wrapper-741152993481.asia-south1.run.app/llm/query";
const LLM_API_TOKEN = "lw_dROFyXFUyIZ4FXMIqxUs3RFcOPOyUoS8hnZWzqXtHlI";

async function queryLLM(prompt) {
  try {
    const response = await axios.post(
      LLM_API_URL,
      {
        prompt,
        metadata: {
          client: "collections-optimizer",
          traceId: `trace_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          timestamp: new Date().toISOString(),
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${LLM_API_TOKEN}`,
        },
        timeout: 30000, // 30 second timeout
      }
    );

    // Handle various response formats
    const result =
      response.data.response ||
      response.data.text ||
      response.data.content ||
      response.data.message;

    if (!result) {
      console.error("Unexpected LLM response format:", response.data);
      throw new Error("LLM returned unexpected response format");
    }

    return result;
  } catch (error) {
    console.error("LLM API error:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });

    // Return fallback message on error
    return "I apologize, but I'm unable to generate a personalized message at this time. Please contact us at (555) 123-4567 to discuss your account.";
  }
}

module.exports = {
  queryLLM,
};
