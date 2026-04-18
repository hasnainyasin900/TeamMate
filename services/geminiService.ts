
import { GoogleGenAI, Type } from "@google/genai";
import { MarketData, ProductStrategy, DiscoveredProduct, PostAnalysis, PageAnalysis, Currency, OpportunityAnalysis } from "../types";

const cleanAndParseJSON = (text: string) => {
  try {
    return JSON.parse(text);
  } catch (e) {
    const match = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (match) {
      try {
        return JSON.parse(match[1]);
      } catch (e2) {}
    }
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end !== -1) {
        try {
            return JSON.parse(text.substring(start, end + 1));
        } catch (e3) {}
    }
    return {};
  }
};

export const fetchMarketAnalysis = async (country: string, category: string): Promise<MarketData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Analyze current e-commerce market trends for category "${category}" in ${country}. 
  Return valid JSON:
  {
      "demandScore": 0,
      "buyerActivity": "High/Moderate",
      "trendDirection": "Rising/Stable/Declining",
      "seasonalInfluence": "string",
      "spendingBehavior": "string",
      "opportunityLevel": "string"
  }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] },
    });
    const data = cleanAndParseJSON(response.text || "{}");
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web ? { title: chunk.web.title, uri: chunk.web.uri } : null)
      .filter(Boolean) || [];

    return { 
        demandScore: data.demandScore || 50,
        buyerActivity: data.buyerActivity || "Moderate",
        trendDirection: data.trendDirection || "Stable",
        seasonalInfluence: data.seasonalInfluence || "None",
        spendingBehavior: data.spendingBehavior || "Average",
        opportunityLevel: data.opportunityLevel || "Medium",
        sources 
    };
  } catch (error) {
    return { demandScore: 50, buyerActivity: "Moderate", trendDirection: "Stable", seasonalInfluence: "Data Unavailable", spendingBehavior: "Data Unavailable", opportunityLevel: "Medium", sources: [] };
  }
};

export const fetchDeepStrategy = async (
  inputs: { productName: string; category: string; country: string; budget: string; goal: string; campaignObjective?: string; platforms?: string[] },
  currency: Currency,
  imageData?: string
): Promise<ProductStrategy> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const platformsList = inputs.platforms && inputs.platforms.length > 0 ? inputs.platforms.join(', ') : 'Meta (Facebook/Instagram)';

  const userPrompt = `
    Role: Senior Multi-Platform Ads Strategist.
    Goal: Create an expert scale plan for "${inputs.productName}" in ${inputs.country} with a ${inputs.budget} ${currency} budget.
    Platforms to target: ${platformsList}.
    Objective: ${inputs.campaignObjective || "Sales/Conversions"}.

    Return a comprehensive report in Markdown, including:
    # SECTION 1 — PERFORMANCE FORECAST
    # SECTION 2 — AUDIENCE ANALYTICS
    # SECTION 3 — CAMPAIGN HIERARCHY (ABO/CBO)
    # SECTION 4 — CREATIVE ANGLE TABLE
    # SECTION 5 — AUTOMATION & SCALING RULES

    At the end, append a JSON object:
    {
      "winningScore": { "score": number, "verdict": "TEST/SCALE", "strengths": string[], "weaknesses": string[] },
      "suggestedImagePrompts": [{ "prompt": "string", "ratio": "string", "style": "string", "placement": "string" }],
      "bestPostingTimes": [{ "day": "string", "times": "string", "reason": "string" }],
      "adMockups": [
         {
            "platform": "Must use names from selected platforms list",
            "format": "Use specific types like FEED, CAROUSEL, TIKTOK_SPARK, YOUTUBE_SKIPPABLE, YOUTUBE_OVERLAY",
            "headline": "string",
            "primaryText": "string",
            "cta": "string",
            "visualDescription": "string"
         }
      ],
      "estimatedPerformance": [
         {
            "platform": "string",
            "spendPercentage": number,
            "projectedROAS": number,
            "estimatedConversions": number,
            "ctr": number,
            "cpc": number,
            "cpa": number
         }
      ]
    }
  `;

  const parts: any[] = [{ text: userPrompt }];
  if (imageData) parts.push({ inlineData: { mimeType: "image/jpeg", data: imageData.split(',')[1] } });

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: { parts },
    config: { 
        thinkingConfig: { thinkingBudget: 4096 },
        systemInstruction: "You are an advanced growth strategist. Always provide data for ALL requested platforms and use modern ad formats like TIKTOK_SPARK and specialized YouTube formats." 
    }
  });

  const fullText = response.text || "";
  const jsonMatch = fullText.match(/```json\n([\s\S]*?)\n```/);
  let jsonPart = { winningScore: { score: 0, verdict: 'TEST', strengths: [], weaknesses: [] }, suggestedImagePrompts: [], bestPostingTimes: [], adMockups: [], estimatedPerformance: [] };
  let markdownReport = fullText;

  if (jsonMatch) {
    try {
      jsonPart = JSON.parse(jsonMatch[1]);
      markdownReport = fullText.replace(jsonMatch[0], "");
    } catch (e) {}
  }

  return { ...jsonPart, markdownReport } as ProductStrategy;
};

export const findBusinessPartners = async (country: string, industry: string, budget: string, currency: Currency, details?: { city?: string, interests?: string }): Promise<DiscoveredProduct[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Suggest 12 winning e-commerce products for ${industry} in ${country}. Budget: ${budget} ${currency}. Return JSON array of objects with: name, category, description, pricePoint, confidenceScore (0-100), whyItWorks, profitMargin, potentialPartners (array), trendHistory (8 numbers), demandLevel, expertTip.`;
  try {
      const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt,
          config: { responseMimeType: "application/json" }
      });
      return JSON.parse(response.text || "[]");
  } catch (e) { return []; }
};

export const fetchOpportunityAnalysis = async (productName: string, country: string): Promise<OpportunityAnalysis> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Deep dive analysis for product "${productName}" in ${country}. 
    IMPORTANT: You must return valid JSON with specific array structures.
    Return JSON format: 
    {
      "sourcingInfo": { 
        "suppliers": ["string (array)"], 
        "estimatedCost": "string", 
        "recommendedMOQ": "string", 
        "shippingAdvice": "string" 
      }, 
      "marketDemandAnalysis": "string", 
      "competitors": [
        { 
          "name": "string", 
          "adSpend": "string", 
          "channels": ["string (array)"], 
          "keyMessaging": "string", 
          "swot": { "strengths": ["string"], "weaknesses": ["string"] } 
        }
      ], 
      "marketEntryBarriers": ["string (array)"], 
      "productLifespan": "string", 
      "recentCampaignHighlights": ["string (array)"]
    }`;
    try {
        const response = await ai.models.generateContent({ 
            model: "gemini-3-flash-preview", 
            contents: prompt, 
            config: { responseMimeType: "application/json" } 
        });
        return cleanAndParseJSON(response.text || "{}");
    } catch (e) { throw e; }
}

export const generateAdImage = async (prompt: string, size: "1K" | "2K" | "4K" = "1K", aspectRatio: string = "1:1"): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelName = (size === "2K" || size === "4K") ? "gemini-3-pro-image-preview" : "gemini-2.5-flash-image";
  try {
    const response = await ai.models.generateContent({
      model: modelName, 
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: aspectRatio as any, imageSize: size as any } }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (error) { throw error; }
};

export const editAdImage = async (base64Image: string, prompt: string): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [{ inlineData: { mimeType: "image/png", data: base64Image.split(',')[1] } }, { text: prompt }] },
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (error) { throw error; }
};

export const optimizePost = async (base64Image: string, country: string = "United States", targetLanguages: string = ""): Promise<PostAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `As a World-Class Creative Strategist, audit this ad creative for the ${country} market. 
  
  IMPORTANT INSTRUCTIONS:
  1. AD COPY: Provide EXACTLY 5 variations of Primary Text based on these angles: FOMO/Scarcity, Storytelling, Benefit-Driven, Question-Based, and Social Proof.
  2. LOCALIZATION: Translate the WINNING primary text into these specific languages: ${targetLanguages || "the top 2 native languages of that country"}.
  3. CTAs: Provide platform-specific CTAs (Meta, TikTok, Google Ads).
  4. PIVOTS: Provide 3 'Creative Sprints' - actionable overhaul plans if this version fails.
  5. TAGS: Provide 10 viral search-optimized keywords/hashtags for this specific item.
  6. VISION: Identify 3 high-impact eye-tracking points (x,y 0-100).

  Return JSON Format: 
  {
    "designScore": 0-100,
    "viralityScore": 0-100,
    "toneOfVoice": "string",
    "psychologyScores": { "urgency": 0-100, "clarity": 0-100, "authority": 0-100, "empathy": 0-100 },
    "targetAudienceMatch": "string",
    "visualHook": "string",
    "colorPsychology": "string",
    "suggestedLayout": "string",
    "attentionPoints": [{ "x": 0-100, "y": 0-100, "label": "string", "note": "string", "sentiment": "positive/negative" }],
    "headline": "string",
    "headlineVariations": ["string"],
    "adCopy": "string",
    "adCopyVariations": ["string"],
    "nativeTranslations": [{ "language": "string", "text": "string" }],
    "benefitBullets": ["string"],
    "cta": "string",
    "platformCtas": [{ "platform": "string", "cta": "string" }],
    "tags": ["string"],
    "improvementTips": ["string"],
    "pivotSuggestions": [{ "title": "string", "prompt": "string", "why": "string" }]
  }`;
  try {
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: { parts: [{ inlineData: { mimeType: "image/jpeg", data: base64Image.split(',')[1] } }, { text: prompt }] }
    });
    return cleanAndParseJSON(response.text || "{}");
  } catch (e) { throw e; }
}

export const analyzePage = async (url: string): Promise<PageAnalysis> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Audit Facebook Page: ${url}. Return JSON: pageScore, engagementRate, contentFrequency, contentMix, actionableTips.`;
    try {
        const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt, config: { tools: [{ googleSearch: {} }] } });
        return cleanAndParseJSON(response.text || "{}");
    } catch (e) {
         return { pageScore: 50, engagementRate: "N/A", contentFrequency: "N/A", contentMix: "N/A", actionableTips: ["Could not analyze."] };
    }
}

export const sendChatMessage = async (history: { role: string, parts: { text: string }[] }[], newMessage: string) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const chat = ai.chats.create({ model: "gemini-3-pro-preview", history: history as any });
    const result = await chat.sendMessage({ message: newMessage });
    return result.text;
}
