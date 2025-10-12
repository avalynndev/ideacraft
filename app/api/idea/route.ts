import { generateObject } from "ai";
import { z } from "zod";
import { NextRequest, NextResponse } from "next/server";
import { google } from "@ai-sdk/google";
import { INGREDIENTS, CATEGORIES } from "@/lib/constants";

const INGREDIENTS_MAP = Object.fromEntries(
  INGREDIENTS.map((i) => [i.id, i.name]),
);
const CATEGORIES_MAP = Object.fromEntries(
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
    )
      return NextResponse.json(
        { error: "At least 2 ingredients required" },
        { status: 400 },
      );

    if (!category)
      return NextResponse.json(
        { error: "Category is required" },
        { status: 400 },
      );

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

    const prompt = `
You are a ${randomTone} expert in emerging technologies.

Generate ONE realistic and creative ${categoryName} startup idea combining:
${ingredientNames.join(", ")}.

Structure (strictly):
- Title: (under 30 chars)
- Description: (under 400 chars)
- Strength: (integer 70–100; see below)

Strength meaning:
70–77 → risky or highly experimental  
78–85 → creative and feasible  
86–94 → strong, innovative, impactful  
95–100 → breakthrough-level (rare)

Choose a believable number based on how futuristic or feasible the idea is.
If it's wild → lower end.  
If it's solid and market-ready → higher end.  
Randomize within that logical range.
`;

    const result = await generateObject({
      model: google("gemini-2.0-flash-exp"),
      schema: IdeaSchema,
      prompt,
      temperature: 0.7,
    });

    let { title, description, strength } = result.object;

    // 🧠 Post-tune the "strength" for realism:
    if (strength < 78 && Math.random() > 0.5)
      strength = 78 + Math.floor(Math.random() * 8);
    if (strength > 94 && Math.random() > 0.4)
      strength = 86 + Math.floor(Math.random() * 9);

    const idea = {
      title,
      description,
      strength,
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
