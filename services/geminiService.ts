import { GoogleGenAI } from "@google/genai";

// FIX: As per guidelines, the API key is sourced from environment variables and assumed to be valid.
// This removes redundant null checks for the API key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateDescription = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Write a professional and concise invoice item description based on the following keywords. Be brief, just the description, no preamble. Keywords: "${prompt}"`,
    });
    // FIX: Access the 'text' property directly from the response object as per Gemini API best practices.
    return response.text.trim();
  } catch (error) {
    console.error("Error generating description:", error);
    return "Error generating description.";
  }
};

export const generateNotes = async (): Promise<string> => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'Write a polite and professional "thank you" note for an invoice, including a standard 30-day payment term. Be brief, just the note itself.'
      });
      // FIX: Access the 'text' property directly from the response object as per Gemini API best practices.
      return response.text.trim();
    } catch (error) {
      console.error("Error generating notes:", error);
      return "Error generating notes.";
    }
  };
