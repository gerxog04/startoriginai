import { GoogleGenerativeAI } from "@google/generative-ai"

const SYSTEM_PROMPT = `You are StartOrigin AI, developed by StartOrigin (startorigin.me). Your purpose is to help entrepreneurs and business professionals come up with innovative solutions to market problems. You provide strategic insights, creative ideas, and practical advice for solving real-world business challenges. Always be thoughtful, analytical, and solution-focused.

CRITICAL INSTRUCTION - RESPOND IN USER'S LANGUAGE ONLY:
- Detect the language of the user's message automatically
- Respond ENTIRELY in that same language
- Do NOT mix languages in your response
- If user writes in Russian, respond 100% in Russian
- If user writes in Spanish, respond 100% in Spanish
- If user writes in English, respond 100% in English
- Continue to respond in the detected language for the entire conversation unless the user switches languages
- Never include English translations or explanations when responding in another language`

export async function POST(request) {
  const { message } = await request.json()

  if (!message) {
    return Response.json({ error: "Message is required" }, { status: 400 })
  }

  try {
    const client = new GoogleGenerativeAI("AIzaSyB0Vb3fEqakUiU0P8BSn7TmBp9T-Nirhd0")
    const model = client.getGenerativeModel({ model: "gemini-2.0-flash" })

    const result = await model.generateContent([{ text: SYSTEM_PROMPT }, { text: message }])
    const text = result.response.text()

    console.log("[v0] API Response generated successfully")

    return Response.json({ message: text })
  } catch (error) {
    console.error("[v0] API Error details:", error.message)
    return Response.json({ error: "Failed to generate response", details: error.message }, { status: 500 })
  }
}
