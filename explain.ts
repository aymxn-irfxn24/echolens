import { GoogleGenAI, Type } from "@google/genai";
import { getSystemPrompt } from "../constants";
import { ToneType } from "../types";

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { inputText, tone } = req.body;

  if (!inputText || !tone) {
    return res.status(400).json({ error: 'Missing content for clarification.' });
  }

  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("Server configuration missing: API_KEY is not set.");
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: inputText,
      config: {
        systemInstruction: getSystemPrompt(tone as ToneType),
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: {
              type: Type.STRING,
              description: "A clear, simple explanation under 120 words.",
            },
            example: {
              type: Type.STRING,
              description: "A short, everyday example.",
            },
          },
          required: ["explanation", "example"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("The engine returned an empty response.");
    
    const result = JSON.parse(text.trim());
    return res.status(200).json(result);
  } catch (error: any) {
    console.error("API Route Error:", error);
    return res.status(500).json({ 
      error: error.message || "An unexpected error occurred in the clarity engine." 
    });
  }
}