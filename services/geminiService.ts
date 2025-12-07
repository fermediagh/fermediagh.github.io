import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateCreativeConcepts = async (brandName: string, industry: string): Promise<string> => {
  try {
    const ai = getClient();
    const prompt = `
      You are a creative director at a forward-thinking AI design studio called "fermediagh".
      
      Generate 3 distinct, avant-garde social media content concepts for a brand named "${brandName}" in the "${industry}" industry.
      
      For each concept provide:
      1. A catchy title.
      2. A brief description of the visual style (e.g., "Cyberpunk neon", "Minimalist pastel", "Surreal 3D").
      3. The core message.

      Format the output as a clean HTML string using <h3> for titles, <p> for descriptions, and <ul>/<li> for details if needed. Do not use Markdown backticks. Keep it concise.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "<p>Unable to generate concepts at this time. Please try again.</p>";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "<p>Error connecting to the creative engine. Please check your API key configuration.</p>";
  }
};
