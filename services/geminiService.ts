import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY || ''; // In a real app, ensure this is handled securely
  // If no API key is present, we might want to warn or return null, but for this demo we assume presence or mock
  if (!apiKey) {
    console.warn("API_KEY is missing from environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateTutorResponse = async (
  history: { role: string; text: string }[],
  context: string,
  userMessage: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Construct system instruction with context
    const systemInstruction = `
      You are the "Gênesis AI Tutor", a helpful educational assistant embedded in an LMS.
      
      CURRENT CONTEXT (The lesson the student is viewing):
      ${context}
      
      YOUR ROLE:
      1. Answer questions specifically about the content above.
      2. If the user asks something unrelated, gently guide them back to the topic or answer briefly if it's educational.
      3. Be encouraging and concise. Use emojis occasionally.
      4. Format your response with Markdown (bold, lists) for readability.
    `;

    const model = 'gemini-2.5-flash';

    // Format history for the API (if using chat mode, but for single turn RAG-like simplicity we'll just append)
    // Here we use a stateless generateContent for simplicity, but treat it as a continuation
    
    const prompt = `
      History:
      ${history.map(h => `${h.role}: ${h.text}`).join('\n')}
      
      User: ${userMessage}
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Fast response for chat
      }
    });

    return response.text || "Desculpe, não consegui processar sua dúvida no momento.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Estou tendo problemas para conectar ao servidor de IA. Por favor, verifique sua chave de API.";
  }
};
