import { GoogleGenAI, Modality } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the Gemini AI client
const ai = new GoogleGenAI({ apiKey });

export const generateLovePoem = async (topic: string = "love and appreciation for my wife"): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. I can't write a poem right now, but I still love you!";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a short, romantic, and sweet poem (max 4 lines) about ${topic}. Keep it heartwarming and personal.`,
    });
    
    return response.text || "Roses are red, violets are blue, I'm lucky to have a wife like you.";
  } catch (error) {
    console.error("Error generating poem:", error);
    return "Even when technology fails, my love for you never will.";
  }
};

export const generatePoemFromMessages = async (messages: string[]): Promise<string> => {
    if (!apiKey) return "My love for you is too great for words right now.";
    
    const context = messages.map(m => `- ${m}`).join('\n');
    const prompt = `
      Write a beautiful, romantic poem for my wife for Rose Day.
      It MUST strictly incorporate the themes and sentiments from these specific messages:
      ${context}
      
      Make it cohesive, rhyming, and deeply emotional. Limit to 8-10 lines.
    `;
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text || "You are my everything.";
    } catch (error) {
      console.error("Error generating customized poem:", error);
      return "You are the best mom, the most beautiful soul, and my financial guru. I love you.";
    }
};

export const generateSpeech = async (text: string): Promise<string | null> => {
    if (!apiKey) return null;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
          },
        },
      });
      return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || null;
    } catch (error) {
        console.error("Error generating speech:", error);
        return null;
    }
}
