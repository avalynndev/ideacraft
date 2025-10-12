import { generateObject } from "ai";
import { z } from "zod";
import { NextRequest, NextResponse } from "next/server";
import { google } from "@ai-sdk/google";
import { INGREDIENTS, CATEGORIES } from "@/lib/constants";

const INGREDIENTS_MAP: Record<string, string> = Object.fromEntries(
  INGREDIENTS.map((i) => [i.id, i.name]),
);

const CATEGORIES_MAP: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.name]),
);

const IdeaSchema = z.object({
  title: z.string().max(60),
  description: z.string().max(500),
  strength: z.number().int().min(70).max(100),
});

export async function POST(req: NextRequest) {
  try {
    const { ingredientIds, category } = await req.json();

    if (
      !ingredientIds ||
      !Array.isArray(ingredientIds) ||
      ingredientIds.length < 2
    ) {
      return NextResponse.json(
        { error: "At least 2 ingredients required" },
        { status: 400 },
      );
    }

    if (!category) {
      return NextResponse.json(
        { error: "Category is required" },
        { status: 400 },
      );
    }

    const ingredientNames = ingredientIds
      .map((id: string) => INGREDIENTS_MAP[id])
      .filter(Boolean);

    const categoryName =
      CATEGORIES_MAP[category]
        ?.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, "")
        .trim() || category;

    const tones = [
      "imaginative",
      "analytical",
      "visionary",
      "pragmatic",
      "futuristic",
      "realist",
      "trend-spotting",
      "market-focused",
      "experimental",
      "inventive",
      "disruptive",
      "empathetic",
    ];
    const randomTone = tones[Math.floor(Math.random() * tones.length)];

    const prompt = `You are a ${randomTone} tech expert in emerging technologies and startup innovation.

Task:
Generate one groundbreaking ${categoryName} idea that combines these technologies/concepts:
${ingredientNames.join(", ")}.

Your output must strictly follow this structure:
- Title: (under 30 characters, catchy, creative)
- Description: (under 400 characters, explain the idea, purpose, and target users)
- Strength: (integer between 70–100, based on the criteria below)

Strength Guidelines:
- 70–77 → Risky or highly experimental, with limited short-term feasibility.
- 78–85 → Creative and feasible, though may need refinement or validation.
- 86–94 → Realistically strong, highly innovative, and commercially or socially impactful.
- 95–100 → Breakthrough-level concept with exceptional market readiness — rare and exceptional.

Most realistic ideas should fall between 78–94. Use your judgment to assign a believable score.
Avoid always choosing the same number. 

Focus on realism, novelty, and human relevance. The output should feel original and grounded.`;

    const result = await generateObject({
      model: google("gemini-2.0-flash-exp"),
      schema: IdeaSchema,
      prompt,
      temperature: 0.9,
    });

    const idea = {
      ...result.object,
      ingredients: ingredientIds,
      category,
    };

    return NextResponse.json(idea);
  } catch (error) {
    console.error("Error generating idea:", error);
    return NextResponse.json(
      {
        title: "Revolutionary Idea",
        description:
          "An innovative concept combining multiple technologies to solve real-world problems.",
        strength: Math.floor(Math.random() * 31) + 70,
        ingredients: [],
        category: "",
      },
      { status: 500 },
    );
  }
}
