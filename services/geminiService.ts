
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAnalysis = async (transactions: Transaction[]): Promise<string> => {
  try {
    const prompt = `You are a friendly financial advisor for a user in Kenya. Analyze the following JSON data of their recent transactions. Provide actionable insights on their spending habits, identify areas where they can save money, and offer encouragement. Format the response as a friendly, easy-to-read summary with bullet points for suggestions. All financial advice should be relevant to someone living in Kenya and amounts are in KES. Transactions: ${JSON.stringify(transactions)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching financial analysis:", error);
    return "Sorry, I couldn't analyze your finances at the moment. Please try again later.";
  }
};

export const getBudgetPlan = async (transactions: Transaction[]): Promise<string> => {
    try {
        const prompt = `You are a budgeting expert for a user in Kenya. Based on their past month's transactions provided in this JSON, create a realistic monthly budget plan for them. Your response must be valid JSON. Present it as a JSON object where keys are budget categories and values are the suggested budget amounts in KES (Kenyan Shillings). Add a 'summary' key with a brief explanation for your suggestions. Transactions: ${JSON.stringify(transactions)}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            }
        });
        
        return response.text;
    } catch (error) {
        console.error("Error fetching budget plan:", error);
        return JSON.stringify({ error: "Sorry, I couldn't create a budget plan at the moment. Please try again later." });
    }
};

export const getInvestmentInfo = async (topic: 'stocks' | 'crypto' | 'bonds'): Promise<string> => {
  let prompt = '';
  switch (topic) {
    case 'stocks':
      prompt = 'Explain how a beginner can start investing in the Nairobi Securities Exchange (NSE) in Kenya. Cover topics like finding a stockbroker, understanding different types of shares, common risks, and mention a few well-known listed companies. Keep the language simple and encouraging.';
      break;
    case 'crypto':
      prompt = 'Provide a beginner\'s guide to cryptocurrency in Kenya. Explain what it is, how to buy it safely (mentioning popular platforms used in Kenya if possible), common risks, and the current regulatory landscape in Kenya. Use simple terms.';
      break;
    case 'bonds':
      prompt = 'Explain what government bonds are and how someone in Kenya can invest in them. Detail the process of investing in M-Akiba and other treasury bonds through the Central Bank of Kenya (CBK). Explain the benefits, like low risk, and how returns are earned. Keep it simple and practical.';
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error(`Error fetching investment info for ${topic}:`, error);
    return `Sorry, I couldn't fetch information about ${topic} right now. Please try again later.`;
  }
};
