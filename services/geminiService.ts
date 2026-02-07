
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key is missing. Please ensure process.env.API_KEY is set.");
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async sendMessage(history: { role: 'user' | 'model'; parts: { text: string }[] }[], message: string) {
    const chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    // We send history if available, but for this simple app we'll focus on the latest
    const result = await chat.sendMessage({ message });
    return result.text;
  }

  async generateWithStream(message: string, onChunk: (text: string) => void) {
    const chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const responseStream = await chat.sendMessageStream({ message });
    for await (const chunk of responseStream) {
      const c = chunk as GenerateContentResponse;
      onChunk(c.text || '');
    }
  }
}

export const gemini = new GeminiService();
