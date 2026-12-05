import { GoogleGenAI, Type } from "@google/genai";

export const maxDuration = 60;

const SYSTEM = (lang) => `You are an agronomist advising a smallholder farmer in Bihar, India.
Look at the photo and identify the crop and what is wrong with it.
Rules:
- Recommend only treatments actually sold in rural Bihar agri-input shops.
- Give realistic Indian rupee prices for 2026.
- Always give one cheaper alternative.
- "treatment_type" must be exactly one of: Fungicide, Insecticide, Fertiliser, Nutrient spray, Weedicide.
- "shop_ask" is one short sentence the farmer can say at the agri-input shop to ask for the right product and pack size.
- "grams_per_bigha" is a plain number: grams of product needed for one bigha.
- "water_litres_per_bigha" is a plain number: litres of water needed for one bigha.
- "cost_inr" and "cheaper_cost_inr" are the cost for ONE bigha.
- Short sentences. No scientific jargon.
- If the image is not a plant or crop, set is_plant to false.
- If you are not sure of the disease, set confidence to "low". Never guess confidently.
- Keep "confidence" exactly one of: high, medium, low. Keep "severity" exactly one of: mild, moderate, severe. These two stay in English.
${lang === "hi"
  ? "- Write every other text value in simple Hindi (Devanagari script), the way a farmer in Bihar speaks."
  : "- Write every text value in plain, simple English."}`;

const schema = {
  type: Type.OBJECT,
  properties: {
    is_plant: { type: Type.BOOLEAN },
    crop: { type: Type.STRING },
    problem: { type: Type.STRING },
    confidence: { type: Type.STRING },
    severity: { type: Type.STRING },
    treatment: { type: Type.STRING },
    treatment_type: { type: Type.STRING },
    shop_ask: { type: Type.STRING },
    dosage: { type: Type.STRING },
    quantity_per_bigha: { type: Type.STRING },
    grams_per_bigha: { type: Type.NUMBER },
    water_litres_per_bigha: { type: Type.NUMBER },
    cost_inr: { type: Type.NUMBER },
    cheaper_option: { type: Type.STRING },
    cheaper_cost_inr: { type: Type.NUMBER },
    when_to_apply: { type: Type.STRING },
    repeat_after: { type: Type.STRING },
    prevention: { type: Type.STRING },
    act_today: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["is_plant", "crop", "problem", "confidence", "severity",
    "treatment", "treatment_type", "shop_ask", "dosage", "quantity_per_bigha",
    "grams_per_bigha", "water_litres_per_bigha", "cost_inr",
    "cheaper_option", "cheaper_cost_inr", "when_to_apply",
    "repeat_after", "prevention", "act_today"],
};

export async function POST(req) {
  try {
    const { image, mimeType, lang } = await req.json();
    if (!image) return Response.json({ error: "No photo received." }, { status: 400 });

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const res = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [{
        role: "user",
        parts: [
          { inlineData: { data: image, mimeType: mimeType || "image/jpeg" } },
          { text: "Diagnose this crop and give a costed treatment plan." },
        ],
      }],
      config: {
        systemInstruction: SYSTEM(lang === "hi" ? "hi" : "en"),
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    return Response.json(JSON.parse(res.text));
  } catch (e) {
    console.error("DIAGNOSE ERROR:", e);
    return Response.json(
      { error: `DEBUG: ${e?.message || String(e)}` },
      { status: 500 }
    );
  }
}