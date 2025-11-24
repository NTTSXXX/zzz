import { GoogleGenAI } from "@google/genai";
import { Partner } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePartnerSynergyReport = async (partners: Partner[]): Promise<string> => {
  try {
    const partnerList = partners.map(p => `${p.name} (${p.tier}): ${p.description}`).join('\n');
    
    const prompt = `
      You are a Chief Strategy Officer. Analyze the following list of business partners for our company "Nexus Core".
      
      Partners:
      ${partnerList}
      
      Write a short, compelling 3-sentence paragraph explaining why this specific ecosystem of partners makes Nexus Core a market leader. 
      Focus on the synergy between Infrastructure, AI, and Security. 
      Tone: Visionary, Professional, High-Tech.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Analysis currently unavailable. Our ecosystem is evolving.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate insight at this time. Please verify API configuration.";
  }
};