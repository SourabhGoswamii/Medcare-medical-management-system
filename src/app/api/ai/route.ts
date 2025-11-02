import { NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: NextRequest) {
  try {
    const { messages, imageUrl } = await req.json();

    // Initialize Gemini client (auto-uses GEMINI_API_KEY from environment)
    const ai = new GoogleGenAI({});

    // Prepare the prompt
    const prompt = messages.map((msg: any) => `${msg.role}: ${msg.content}`).join("\n");

    // Build the input for Gemini
    let contents: any;

    if (imageUrl) {
      const response = await fetch(imageUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch image from URL: ${response.statusText}`);
      }
      const contentType = response.headers.get("content-type") || "image/jpeg";
      const buffer = await response.arrayBuffer();
      const data = Buffer.from(buffer).toString("base64");

      contents = [
        {
          role: "user",
          parts: [
            { text: `${prompt}\nUser has also uploaded an image related to their condition. Please analyze it.` },
            {
              inlineData: {
                mimeType: contentType,
                data: data,
              },
            },
          ],
        },
      ];
    } else {
      contents = [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ];
    }

    // Generate content using Gemini 2.5 Flash
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
    });

    // Return the text response
    const formattedResponse = {
      id: 'chatcmpl-' + Date.now(),
      object: 'chat.completion',
      created: Math.floor(Date.now() / 1000),
      model: 'gemini-2.5-flash',
      choices: [
        {
          index: 0,
          message: {
            role: 'assistant',
            content: response.text,
          },
          finish_reason: 'stop',
        },
      ],
      usage: {
        prompt_tokens: 0,
        completion_tokens: 0,
        total_tokens: 0,
      },
    };

    return new Response(
      JSON.stringify(formattedResponse),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in AI chat completion:", error);
    return new Response(
      JSON.stringify({ error: "Failed to get AI response" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
