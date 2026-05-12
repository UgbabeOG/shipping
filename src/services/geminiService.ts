import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeShipRoute(shipName: string, destination: string, status: string, history: any[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the maritime route for ${shipName} heading to ${destination}. Current status is ${status}. History: ${JSON.stringify(history)}. 
      Provide a brief expert analysis (2-3 sentences) on potential delays, weather impact, and route efficiency. 
      Format as a professional maritime logistics report.`,
    });
    return response.text || "Analysis unavailable at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate real-time AI analysis.";
  }
}
