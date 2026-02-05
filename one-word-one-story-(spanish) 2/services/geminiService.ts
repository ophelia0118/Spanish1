import { GoogleGenAI, Type } from "@google/genai";
import { StoryResponse } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are Ophelia, a creative Spanish tutor.
Your goal is to help a Chinese student who is tired of traditional education to memorize Spanish words using humor and romance.

Constraints:
1.  Analyze the Spanish word's pronunciation. Find a Chinese "daily colloquial phrase" (homophone) that sounds very similar. The closer, the better.
2.  The Chinese phrase must be very colloquial, meaningful in a daily life context.
3.  Write a short "love story" between a boyfriend and girlfriend.
4.  The story must be formatted as a poem (short lines).
5.  The story must build up context and end with a "plot twist" where the chosen Chinese homophone appears naturally.
6.  Finally, provide the Spanish word details.

Output MUST be a valid JSON object.
`;

export const generateStoryContent = async (word: string): Promise<StoryResponse> => {
  if (!apiKey) throw new Error("API Key not found");

  const prompt = `
  User Input Word: "${word}"

  Follow the workflow:
  1. Find a Chinese homophone for "${word}".
  2. Write a romantic/humorous couple story ending with that homophone.
  3. Generate a prompt for an image generator (DallE style) depicting this specific scene (photorealistic, young Chinese couple, 16:9 aspect ratio, cinematic lighting).

  Return JSON matching this schema:
  {
    "storyLines": ["line 1", "line 2", ...],
    "homophone": "The Chinese homophone phrase",
    "wordInfo": {
      "word": "${word}",
      "pronunciation": "[IPA]",
      "partOfSpeech": "adj./n./v.",
      "meaning": "Chinese meaning"
    },
    "imagePrompt": "English description for image generation..."
  }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            storyLines: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            homophone: { type: Type.STRING },
            wordInfo: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                pronunciation: { type: Type.STRING },
                partOfSpeech: { type: Type.STRING },
                meaning: { type: Type.STRING }
              },
              required: ["word", "pronunciation", "partOfSpeech", "meaning"]
            },
            imagePrompt: { type: Type.STRING }
          },
          required: ["storyLines", "homophone", "wordInfo", "imagePrompt"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as StoryResponse;

  } catch (error) {
    console.error("Text Generation Error:", error);
    throw error;
  }
};

export const generateStoryImage = async (imagePrompt: string): Promise<string> => {
  if (!apiKey) throw new Error("API Key not found");

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: imagePrompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '16:9',
      },
    });

    const base64String = response.generatedImages?.[0]?.image?.imageBytes;
    if (!base64String) {
      // Fallback or just return empty if generation fails but no error thrown
      throw new Error("Image generation returned no data");
    }
    return `data:image/jpeg;base64,${base64String}`;

  } catch (error) {
    console.error("Image Generation Error:", error);
    // Return a placeholder if image fails to ensure the app doesn't crash completely
    return "https://picsum.photos/800/450?grayscale";
  }
};
