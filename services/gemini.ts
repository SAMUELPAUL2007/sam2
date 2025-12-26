
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const sendMessageToSam = async (message: string, history: { role: string; parts: { text: string }[] }[]) => {
  const ai = getAI();
  const chat = ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: [
      ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.parts[0].text }] })),
      { role: 'user', parts: [{ text: message }] }
    ],
    config: {
      systemInstruction: "You are Sam, a futuristic, friendly, and highly intelligent AI assistant integrated into the SamOS ecosystem. You help users with productivity, information, and entertainment. Always use clear formatting, bullet points, and an encouraging tone. Keep responses readable and interactive.",
    },
  });

  const response = await chat;
  return response.text;
};
