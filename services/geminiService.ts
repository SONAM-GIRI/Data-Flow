
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHRInsights = async (context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an HR Assistant for Dayflow HRMS. Based on the following context about the employee or company, provide 3 short, actionable insights or recommendations. Context: ${context}`,
      config: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to fetch AI insights at this moment.";
  }
};

export const analyzeLeaveRequest = async (reason: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Evaluate this leave request reason for an HR manager. Summarize the tone and urgency: "${reason}"`,
      config: {
        maxOutputTokens: 200,
      }
    });
    return response.text;
  } catch (error) {
    return "Analysis unavailable.";
  }
};

export const analyzeCompanyData = async (data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a Senior HR Strategist. Analyze this organizational data and generate a professional "Executive Briefing" for the CEO. 
      Focus on workforce health, operational efficiency, and potential bottlenecks. 
      Format the response with clear headings: "Workforce Overview", "Operational Insights", and "Strategic Recommendations".
      Data: ${JSON.stringify(data)}`,
      config: {
        maxOutputTokens: 1000,
        temperature: 0.8
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Strategy Error:", error);
    return "The AI Strategist is currently offline. Please try again in a moment.";
  }
};
