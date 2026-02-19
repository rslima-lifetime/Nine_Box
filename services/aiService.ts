import { GoogleGenAI, Type } from "@google/genai";

export const classifyEmployee = async (
  description: string,
  apiKey: string
): Promise<{ readiness: number; potential: number; reasoning: string }> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Analyze the following employee description and categorize them into a 9-Box Talent Matrix.
    
    The Matrix Axes are:
    1. Readiness (Prontidão) - X Axis: 1 (Low), 2 (Medium), 3 (High)
    2. Potential (Potencial) - Y Axis: 1 (Low), 2 (Medium), 3 (High)

    Employee Description: "${description}"

    Return the readiness (1-3) and potential (1-3) scores, along with a short reasoning.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            readiness: { type: Type.INTEGER, description: "1, 2, or 3" },
            potential: { type: Type.INTEGER, description: "1, 2, or 3" },
            reasoning: { type: Type.STRING },
          },
          required: ["readiness", "potential", "reasoning"],
        },
      },
    });

    if (response.text) {
        const data = JSON.parse(response.text);
        // Ensure bounds
        const r = Math.max(1, Math.min(3, data.readiness));
        const p = Math.max(1, Math.min(3, data.potential));
        return { readiness: r, potential: p, reasoning: data.reasoning };
    }
    throw new Error("No response text");

  } catch (error) {
    console.error("AI Classification failed:", error);
    // Fallback default
    return { readiness: 2, potential: 2, reasoning: "Failed to classify, defaulting to center." };
  }
};