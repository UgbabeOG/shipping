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

export async function generateProfileImage(userName: string, vesselName: string) {
  try {
    // Note: Using gemini-2.5-flash-image as the default image generation model
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Create a high-end, sophisticated social media profile image for a maritime elite member. 
            The style should be ultra-modern, cinematic, and industrial-luxe. 
            Include the text "ATTENDING GASOLINE PARTY" in a bold, sleek, futuristic font. 
            Background: A massive modern Nexacrude cargo ship ${vesselName} at night with glowing blue neon accents and a busy futuristic port. 
            Atmosphere: Exclusive, powerful, and mysterious.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned from model.");
  } catch (error) {
    console.error("Image Generation Error:", error);
    throw error;
  }
}
