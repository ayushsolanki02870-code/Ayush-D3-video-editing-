import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateSubtitles(videoDescription: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a list of subtitles for a video with this description: "${videoDescription}". 
    Return a JSON array of objects with "text", "startTime" (seconds), and "endTime" (seconds). 
    Make them cinematic and engaging.`,
    config: {
      responseMimeType: "application/json",
    }
  });
  
  return JSON.parse(response.text);
}

export async function generateAIArtPrompt(style: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a highly detailed AI art prompt for a video background in the style of "${style}". 
    Focus on 3D aesthetics, lighting, and composition.`,
  });
  
  return response.text;
}

export async function generateAIImage(prompt: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }],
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
}
