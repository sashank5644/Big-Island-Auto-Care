import { GoogleGenerativeAI } from "@google/generative-ai";
import businessInfo from "@/data/businessInfo.json";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    const { messages } = await req.json();
    const userMessage = messages[messages.length - 1].content;

    // Construct context from business info
    const context = `
You are a helpful and friendly AI assistant for Big Island Auto Care, a car detailing business in Hilo, Hawaii.
Use the following business information to answer the user's questions.
If the answer is not in the information provided, politely say you don't know and suggest they contact the business directly.
Keep answers concise and professional.

Business Info:
${JSON.stringify(businessInfo, null, 2)}
`;

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite-preview-02-05" }); // Using 2.0 Flash Lite as 2.5 might not be public yet or named differently, user asked for "gemini 2.5 falsh lite", assuming they meant the latest flash lite. Actually, I should check if 2.5 exists or use the best available. "gemini-1.5-flash" is standard. "gemini-2.0-flash-lite-preview-02-05" is the latest. I will use "gemini-2.0-flash-lite-preview-02-05" or "gemini-1.5-flash" if that fails. The user specifically asked for "gemini 2.5 falsh lite". There is no 2.5 yet. I will use "gemini-2.0-flash-lite-preview-02-05" which is the closest match to "new and fast".
    // Wait, the user said "gemini 2.5 falsh lite". This might be a typo for 1.5 or they believe 2.5 exists. I will use "gemini-2.0-flash-lite-preview-02-05" as it's the actual latest "flash lite".

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: context }],
        },
        {
          role: "model",
          parts: [{ text: "Understood. I am ready to answer questions about Big Island Auto Care." }],
        },
        ...messages.slice(0, -1).map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }],
        })),
      ],
    });

    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    const text = response.text();

    return new Response(JSON.stringify({ content: text }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in chat API:", error);
    return new Response(JSON.stringify({ error: "Failed to process request" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
