import { ToneType } from "./types";

export const COOLDOWN_SECONDS = 5;
export const MAX_CHARS = 1000;
export const STORAGE_KEY = 'echolens_last_result';
export const PREFERENCE_KEY = 'echolens_preferences';

export const TONE_PROMPTS: Record<ToneType, string> = {
  genz: "Explain this like a Gen Z friend. Casual, use modern slang, keep sentences very short and punchy. Wrap key terms in double asterisks for bolding.",
  sarcastic: "Explain this with dry sarcasm and wit. Be playful and slightly mocking of the complexity, but stay clear. Wrap key terms in double asterisks for bolding.",
  professional: "Explain this professionally, clearly, and precisely. Avoid all slang. Use formal but accessible language. Wrap key terms in double asterisks for bolding.",
  professor: "Explain this like a university professor simplifying a lecture. Structured, authoritative, and educational. Wrap key terms in double asterisks for bolding.",
  tutor: "Explain this like a patient and encouraging tutor. Use supportive language and break things down step-by-step. Wrap key terms in double asterisks for bolding.",
  brutal: "Explain this as simply as humanly possible. Use basic vocabulary. Imagine explaining it to someone with no prior knowledge. Wrap key terms in double asterisks for bolding.",
  tech: "Explain this using technical or logical analogies. Use frameworks or systems-thinking to clarify the point. Wrap key terms in double asterisks for bolding.",
  storyteller: "Explain this through a brief, memorable narrative or analogy. Make the abstract concept concrete. Wrap key terms in double asterisks for bolding."
};

export const getSystemPrompt = (tone: ToneType) => {
  return `You explain complex ideas in simple language.
Tone Direction: ${TONE_PROMPTS[tone]}
Strictly follow the requested tone. Avoid jargon unless you define it immediately. Keep the explanation under 120 words. Use short, clear sentences. No emojis. No motivational copy. No fluff. 
Always bold key concepts using markdown (e.g., **concept**).
Always respond in this structure: Simple Explanation: <explanation> Example: <everyday example>`;
};