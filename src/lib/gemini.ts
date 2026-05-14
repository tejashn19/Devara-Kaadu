import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function identifySpecies(imageFile: File, mimeType: string) {
  try {
    // Read file as base64
    const reader = new FileReader();
    const base64Promise = new Promise<string>((resolve, reject) => {
      reader.onload = () => resolve((reader.result as string).split(",")[1]);
      reader.onerror = reject;
    });
    
    const base64Data = await base64Promise;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: `Identify this plant, tree, or orchid found in a sacred grove in Karnataka. Please provide the response in a structured JSON format with the following keys exactly:
{
  "name": "Common name",
  "traditionalBelief": "Details about mythological or cultural significance (e.g., related to Naga worship or specific deities)",
  "botanicalName": "Scientific name",
  "ecologicalRole": "Ecological importance in the forest",
  "rarityStatus": "Conservation status (e.g., Rare, Endemic, Common, Endangered)",
  "isRareOrEndemic": true/false
}
If it's not a plant or cannot be identified, return a JSON with empty strings and false for the boolean, but populate traditionalBelief with "Item not recognized as a sacred grove plant."`
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("No response text");
  } catch (error) {
    console.error("Gemini classification failed:", error);
    throw error;
  }
}
