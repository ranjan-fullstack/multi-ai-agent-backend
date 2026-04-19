const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = process.env.GEMINI_API_KEY;
const candidateModels = [
  process.env.GEMINI_MODEL,
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.5-pro",
  "gemini-2.0-flash",
  "gemini-2.0-flash-001",
].filter(Boolean);

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const isRetryableModelError = (message = "") => {
  const normalizedMessage = message.toLowerCase();

  return (
    normalizedMessage.includes("404") ||
    normalizedMessage.includes("not found for api version") ||
    normalizedMessage.includes("no longer available to new users") ||
    normalizedMessage.includes("is not supported for generatecontent")
  );
};

const callAI = async (systemPrompt, userPrompt) => {
  try {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set");
    }

    let lastError = null;

    for (const modelName of candidateModels) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: systemPrompt,
        });

        const result = await model.generateContent(userPrompt);
        const text = result.response.text();

        if (!text) {
          throw new Error(`Empty response received from Gemini model ${modelName}`);
        }

        return text;
      } catch (error) {
        lastError = error;

        if (!isRetryableModelError(error.message)) {
          throw error;
        }
      }
    }

    throw lastError || new Error("No supported Gemini model was available");
  } catch (error) {
    console.error("Gemini Error:", error.message);
    throw new Error("AI request failed");
  }
};

module.exports = { callAI };
