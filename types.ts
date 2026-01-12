
export type ToneType = 
  | 'genz' 
  | 'sarcastic' 
  | 'professional' 
  | 'professor' 
  | 'tutor' 
  | 'brutal' 
  | 'tech' 
  | 'storyteller';

export interface ExplanationResult {
  explanation: string;
  example: string;
  originalText: string;
  timestamp: number;
  tone: ToneType;
}

export interface GeminiResponse {
  explanation: string;
  example: string;
}
