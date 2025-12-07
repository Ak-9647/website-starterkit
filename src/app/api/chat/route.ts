import { NextRequest, NextResponse } from "next/server";
import { generateResponse } from "@/lib/gemini";

export async function POST(request: NextRequest) {
    try {
        const { message } = await request.json();

        if (!message || typeof message !== "string") {
            return NextResponse.json(
                { error: "Message is required" },
                { status: 400 }
            );
        }

        // Check if API key is configured
        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                {
                    response:
                        "Hi! 👋 The AI assistant is not configured yet. Please add your GEMINI_API_KEY to the .env.local file to enable AI responses. You can get a free API key at https://makersuite.google.com/app/apikey",
                },
                { status: 200 }
            );
        }

        const response = await generateResponse(message);

        return NextResponse.json({ response });
    } catch (error) {
        console.error("Chat API Error:", error);

        // Return a friendly error message
        return NextResponse.json(
            {
                response:
                    "I apologize, but I'm having trouble connecting right now. Please try again in a moment! 🔄",
            },
            { status: 200 }
        );
    }
}
