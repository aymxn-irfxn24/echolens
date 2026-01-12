
import { GeminiResponse, ToneType } from "../types";

export const explainText = async (inputText: string, tone: ToneType): Promise<GeminiResponse> => {
  try {
    const response = await fetch('/api/explain', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ inputText, tone }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Server responded with ${response.status}`);
    }

    const data = await response.json();
    return data as GeminiResponse;
  } catch (error: any) {
    console.error("Clarity Service Error:", error);
    throw new Error(error.message || "Failed to communicate with the clarity engine.");
  }
};
