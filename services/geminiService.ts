import { GoogleGenAI } from "@google/genai";
import { Email } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found via process.env.API_KEY");
    throw new Error("Brak klucza API Gemini.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateEmailDraft = async (
  prompt: string, 
  tone: 'formal' | 'casual' = 'formal'
): Promise<string> => {
  try {
    const ai = getAiClient();
    const systemInstruction = tone === 'formal' 
      ? "Jesteś profesjonalnym asystentem biurowym. Napisz e-mail po polsku, który jest uprzejmy, zwięzły i profesjonalny."
      : "Jesteś pomocnym kolegą. Napisz e-mail po polsku, który jest luźny, przyjazny i bezpośredni.";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Nie udało się wygenerować treści.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Wystąpił błąd podczas generowania wiadomości. Sprawdź klucz API.";
  }
};

export const analyzeEmails = async (emails: Email[], requestType: 'today' | 'week' | 'month' | 'reply', extraContext?: string): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Convert emails to a simplified string format for the AI
    const emailData = emails.map(e => 
      `ID: ${e.id} | Od: ${e.sender} (${e.senderEmail}) | Data: ${e.timestamp} | Temat: ${e.subject} | Treść: ${e.body}`
    ).join('\n---\n');

    let prompt = "";
    
    if (requestType === 'reply') {
      prompt = `Oto lista e-maili:\n${emailData}\n\nZadanie: Użytkownik chce odpisać. Kontekst/Polecenie: "${extraContext}". Znajdź odpowiedni e-mail i napisz treść odpowiedzi po polsku.`;
    } else {
      let timeContext = "";
      if (requestType === 'today') timeContext = "dzisiejsze";
      if (requestType === 'week') timeContext = "z tego tygodnia";
      if (requestType === 'month') timeContext = "z tego miesiąca";

      prompt = `Oto lista e-maili:\n${emailData}\n\nZadanie: Przejrzyj e-maile ${timeContext}. Wypisz TYLKO te istotne (np. od szefa, pilne, faktury). Streść je krótko w punktach. Jeśli nic ważnego nie ma, napisz to. Formatuj używając Markdown (pogrubienia). Na końcu zapytaj, czy odpisać na któryś z nich.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "Jesteś osobistym asystentem AI ds. komunikacji. Analizujesz skrzynkę pocztową. Mówisz zwięźle i konkretnie po polsku.",
      },
    });

    return response.text || "Brak odpowiedzi od AI.";

  } catch (error) {
    console.error("Gemini Analyze Error:", error);
    return "Przepraszam, wystąpił błąd połączenia z asystentem.";
  }
};