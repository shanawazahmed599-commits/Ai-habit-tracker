const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require('dotenv');
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "dummy_key");

exports.getAICoachingResponse = async (userMessage, userData) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      You are an expert Productivity and Habit Coach for the "HabitX AI" platform.
      User Profile: ${JSON.stringify(userData)}
      User Question: "${userMessage}"
      
      Provide a concise, motivating, and data-driven response. 
      Use a premium, professional yet encouraging tone.
      Mention specific habits if they are in the user data.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble analyzing your data right now, but stay consistent! You've got this.";
  }
};
