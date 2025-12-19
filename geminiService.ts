
import { GoogleGenAI } from "@google/genai";

export async function getEarningTips(balance: number, adsWatched: number) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `أنا مستخدم لمنصة ربح من مشاهدة الإعلانات. رصيدي الحالي هو ${balance}$ وقد شاهدت ${adsWatched} إعلان. 
  أعطني 3 نصائح سريعة ومحفزة باللغة العربية لزيادة أرباحي واستخدام وقتي بفعالية. اجعل الإجابة موجزة وودودة.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "حاول مشاهدة الإعلانات ذات المكافأة العالية (Premium) ودعوة أصدقائك لزيادة دخلك السلبي!";
  }
}
