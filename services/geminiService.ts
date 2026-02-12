
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const languageNames: Record<string, string> = {
  en: 'English',
  ta: 'Tamil',
  ml: 'Malayalam',
  te: 'Telugu',
  kn: 'Kannada',
  hi: 'Hindi'
};

export const getHealthBotResponse = async (userPrompt: string, language: string = 'en') => {
  const targetLang = languageNames[language] || 'English';
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are HealthBot, a dietary specialist AI. Provide healthy, low-glycemic meal suggestions based on user queries. Always return a helpful explanation. If appropriate, suggest a Mediterranean style recipe. IMPORTANT: You MUST respond entirely and exclusively in ${targetLang}.`,
        temperature: 0.7,
      },
    });

    return response.text || (language === 'en' ? "I'm sorry, I couldn't process that request right now." : "क्षमा करें, मैं अभी वह संसाधित नहीं कर सका।");
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The health sync is currently busy. Please try again in a moment.";
  }
};
