import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { segmentName, characteristics, purchasePatterns, objectionsRaised } = await req.json();

    const prompt = `You are an expert B2B/B2C buyer persona researcher. Generate a detailed buyer persona document based on:

- Customer Segment Name: ${segmentName}
- Common Characteristics: ${characteristics}
- Purchase Patterns: ${purchasePatterns}
- Objections Commonly Raised: ${objectionsRaised}

Create a comprehensive persona document including:
1. Persona Overview (name, role, company snapshot)
2. Demographic Profile (age range, income, location, education)
3. Firmographic Profile (company size, industry, revenue if B2B)
4. Goals & Motivations (what they're trying to achieve)
5. Pain Points & Challenges (their struggles)
6. Buying Journey Stage (awareness, consideration, decision)
7. Preferred Channels (where they consume information)
8. Objections & Concerns (with suggested responses)
9. Message-to-Persona Mapping (messaging that resonates)
10. Persona Quote (a representative quote that captures their mindset)

Format as a well-structured markdown document. Make it feel like a real person.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert buyer persona researcher. Create detailed, realistic B2B and B2C buyer personas.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 2500,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating customer persona:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate persona" },
      { status: 500 }
    );
  }
}
