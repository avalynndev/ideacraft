import { Idea } from "@/types";

export async function generateIdea(
  ingredientIds: string[],
  category: string,
): Promise<Idea> {
  try {
    const response = await fetch("/api/idea", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ingredientIds, category }),
    });

    if (!response.ok) {
      throw new Error("Failed to generate idea");
    }
    console.log(response);

    const data = await response.json();

    return {
      id: `idea-${Date.now()}-${Math.random()}`,
      title: data.title,
      description: data.description,
      ingredients: ingredientIds,
      strength: data.strength,
      category: data.category,
      timestamp: Date.now(),
      isFavorite: false,
    };
  } catch (error) {
    console.error("Error generating idea:", error);
    return {
      id: `idea-${Date.now()}-${Math.random()}`,
      title: "Example Idea",
      description:
        "An innovative concept combining multiple technologies to solve real-world problems.",
      ingredients: ingredientIds,
      strength: Math.floor(Math.random() * 30) + 70,
      category,
      timestamp: Date.now(),
      isFavorite: false,
    };
  }
}

export function saveIdea(idea: Idea) {
  if (typeof window === "undefined") return;

  const saved = getSavedIdeas();
  saved.push(idea);
  localStorage.setItem("savedIdeas", JSON.stringify(saved));
}

export function getSavedIdeas(): Idea[] {
  if (typeof window === "undefined") return [];

  const saved = localStorage.getItem("savedIdeas");
  return saved ? JSON.parse(saved) : [];
}

export function deleteIdea(id: string) {
  if (typeof window === "undefined") return;

  const saved = getSavedIdeas();
  const filtered = saved.filter((idea) => idea.id !== id);
  localStorage.setItem("savedIdeas", JSON.stringify(filtered));
}

export function toggleFavorite(id: string) {
  if (typeof window === "undefined") return;

  const saved = getSavedIdeas();
  const updated = saved.map((idea) =>
    idea.id === id ? { ...idea, isFavorite: !idea.isFavorite } : idea,
  );
  localStorage.setItem("savedIdeas", JSON.stringify(updated));
}
