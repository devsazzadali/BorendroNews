import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const summarizeArticle = async (content: string): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key not found");
    return "AI সারসংক্ষেপ দেখার জন্য API Key প্রয়োজন।";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the following Bengali news article into 3 concise bullet points in Bengali. Use plain text formatting with dashes. \n\nContent: ${content}`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Speed over deep reasoning for summary
      }
    });
    
    return response.text || "দুঃখিত, সারসংক্ষেপ তৈরি করা সম্ভব হয়নি।";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI বর্তমানে ব্যস্ত, পরে আবার চেষ্টা করুন।";
  }
};

export const generateHeadline = async (topic: string): Promise<string> => {
    if (!apiKey) return "নতুন সংবাদ";
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Write a catchy, professional Bengali news headline about: ${topic}. Only return the headline.`,
        });
        return response.text || topic;
    } catch (e) {
        return topic;
    }
}

export const generateImage = async (prompt: string): Promise<string | null> => {
  if (!apiKey) return null;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `Generate a photorealistic news image for the following topic: ${prompt}` }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return null;
  }
};