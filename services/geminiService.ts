import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY || '';
    if (apiKey) {
        aiClient = new GoogleGenAI({ apiKey });
    }
  }
  return aiClient;
};

export const generateResponse = async (prompt: string): Promise<string> => {
  const client = getClient();
  if (!client) return "Error: API Key not configured.";

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful assistant living inside a retro 1984 Macintosh operating system. Keep your answers concise, witty, and formatted in a way that fits a small monochrome screen. Avoid markdown complexity.",
      }
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "System Error: Unable to contact AI core.";
  }
};