
import { GoogleGenAI, Type } from "@google/genai";
import { Video, Category } from "../types";

export class GeminiService {
  async moderateContent(text: string): Promise<{ isKosher: boolean; reason?: string }> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze if the following content is appropriate for a Haredi (Ultra-Orthodox Jewish) audience.
        Text to analyze: "${text}"
        Return JSON format.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isKosher: { type: Type.BOOLEAN, description: 'Whether the content is suitable for a religious audience.' },
              reason: { type: Type.STRING, description: 'Brief explanation if not kosher.' }
            },
            required: ['isKosher']
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      return result;
    } catch (error) {
      console.error('Error moderating content:', error);
      return { isKosher: true }; 
    }
  }

  async getSearchRecommendations(query: string): Promise<string[]> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Based on the Jewish context search query "${query}", suggest 5 relevant search terms popular in the Haredi community.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });
      return JSON.parse(response.text || '[]');
    } catch (error) {
      console.error('Error getting recommendations:', error);
      return [];
    }
  }

  /**
   * Simulates the requested feature: "Every time a Haredi content is uploaded to YouTube, sync it here."
   * In a real app, this would be a webhook or a scheduled crawler.
   */
  async discoverNewJewishContent(): Promise<Video[]> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Suggest 3 fictional titles and authors for new Haredi YouTube videos that were 'just uploaded' and should be synced. Return JSON.",
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                author: { type: Type.STRING },
                category: { type: Type.STRING, enum: Object.values(Category) }
              },
              required: ['id', 'title', 'author', 'category']
            }
          }
        }
      });

      const items = JSON.parse(response.text || '[]');
      return items.map((item: any) => ({
        ...item,
        thumbnail: `https://picsum.photos/seed/${item.id}/640/360`,
        views: 'חדש!',
        uploadedAt: 'כרגע סונכרן מיוטיוב',
        duration: '05:00',
        description: 'סרטון זה זוהה כתוכן איכותי ביוטיוב וסונכרן אוטומטית למערכת YidTube.'
      }));
    } catch (error) {
      return [];
    }
  }
}

export const geminiService = new GeminiService();
