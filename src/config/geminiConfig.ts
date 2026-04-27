import { GoogleGenAI } from '@google/genai';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';

export const client = new GoogleGenAI({
  apiKey: API_KEY,
});

export const getGeminiModel = () => {
  return 'gemini-3-flash-preview'; 
};
