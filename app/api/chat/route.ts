import { NextRequest, NextResponse } from "next/server";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { message, documentText, conversationHistory } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "No message provided" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      return NextResponse.json(
        { error: "Gemini API key not configured" },
        { status: 500 }
      );
    }

    // Build conversation context
    let contextPrompt = `You are a financial analysis assistant. You are helping the user understand their financial document.

Document Content:
${documentText.substring(0, 3000)}${documentText.length > 3000 ? "..." : ""}

Previous Conversation:
`;

    if (conversationHistory && conversationHistory.length > 0) {
      conversationHistory.forEach((msg: Message) => {
        contextPrompt += `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}\n`;
      });
    }

    contextPrompt += `\nUser: ${message}\n\nProvide a helpful, concise answer based on the document content. If the question is not related to the document, politely redirect the user to ask about the document.`;

    // Use Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: contextPrompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Gemini API request failed");
    }

    const data = await response.json();
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiResponse) {
      throw new Error("No response from Gemini");
    }

    return NextResponse.json({
      success: true,
      response: aiResponse.trim(),
    });
  } catch (error) {
    console.error("Error in chat:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to process chat",
      },
      { status: 500 }
    );
  }
}
