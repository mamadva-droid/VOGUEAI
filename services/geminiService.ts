
import { GoogleGenAI } from "@google/genai";
import { FashionSettings } from "../types";

export const generateFashionImage = async (
  modelImage: string,
  clothes: (string | null)[],
  accessories: (string | null)[],
  settings: FashionSettings,
  pose: string,
  masterReference?: string // Optional reference to the first generated shot for consistency
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const parts: any[] = [];
  
  // 1. Model Reference
  parts.push({ inlineData: { data: modelImage.split(',')[1] || modelImage, mimeType: 'image/jpeg' } });
  
  // 2. Clothing References
  clothes.forEach((c) => {
    if (c) parts.push({ inlineData: { data: c.split(',')[1] || c, mimeType: 'image/jpeg' } });
  });

  // 3. Accessory References
  accessories.forEach((a) => {
    if (a) parts.push({ inlineData: { data: a.split(',')[1] || a, mimeType: 'image/jpeg' } });
  });

  // 4. Master Reference (for locking the look in subsequent shots)
  if (masterReference) {
    parts.push({ inlineData: { data: masterReference.split(',')[1] || masterReference, mimeType: 'image/jpeg' } });
  }

  const isMacro = pose.includes('MACRO');

  const promptText = isMacro ? `
    TASK: MACRO TEXTURE FASHION PHOTOGRAPHY.
    SUBJECT: Extreme close-up of the garments and accessories provided in the references.
    CONTENT: Focus ONLY on the fabric structure, textile weave, high-quality stitching, zippers, or jewelry details.
    CRITICAL: NO PERSON. NO FACE. NO MODEL. Just the clothing laid out or hanging, or a close-up section of the material.
    STYLE: Cinematic macro lighting, sharp detail, shallow depth of field. 
    Technical: 8k resolution, commercial catalog macro shot.
  ` : `
    TASK: Professional Catalog Fashion Generation.
    
    IDENTITY PERSISTENCE:
    - You MUST use the EXACT SAME MODEL in every shot. 
    - Face: Identical to the first reference model image.
    - Hair/Makeup: Fixed style across all shots.
    - AGE: Approximately ${settings.modelAge}.
    - BUILD: Body shape MUST BE ${settings.modelBuild}.
    - HEIGHT: Skeletal height MUST BE ${settings.modelHeight}.
    
    OUTFIT PERSISTENCE:
    - The model MUST wear the EXACT SAME OUTFIT combined from the clothing and accessory references.
    - No variations in garment color, fit, or accessory placement.
    
    SCENE:
    - Background: ${settings.background}
    - Lighting: ${settings.lighting}
    - Mood: ${settings.emotion}
    - SPECIFIC POSE: ${pose} while ${settings.action}.
    
    USER DIRECTION: ${settings.userPrompt || 'Standard commercial fashion catalog photography.'}
    
    TECHNICAL: High-end production quality. Perfect anatomy. Consistent lighting.
  `;

  parts.push({ text: promptText });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio: isMacro ? "1:1" : "3:4"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned from Gemini");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
