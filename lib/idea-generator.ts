import { Idea, IdeaRecipe } from '@/types';
import { IDEA_RECIPES, FALLBACK_IDEAS } from './constants';

export function generateIdea(ingredientIds: string[]): Idea {
    const sortedIds = [...ingredientIds].sort();

    const matchingRecipe = IDEA_RECIPES.find(recipe => {
        const sortedRecipeIds = [...recipe.ingredients].sort();
        return sortedRecipeIds.length === sortedIds.length &&
            sortedRecipeIds.every((id, index) => id === sortedIds[index]);
    });

    let recipe: IdeaRecipe;

    if (matchingRecipe) {
        recipe = matchingRecipe;
    } else {
        const randomFallback = FALLBACK_IDEAS[Math.floor(Math.random() * FALLBACK_IDEAS.length)];
        recipe = {
            ...randomFallback,
            ingredients: ingredientIds,
        };
    }

    return {
        id: `idea-${Date.now()}-${Math.random()}`,
        title: recipe.title,
        description: recipe.description,
        ingredients: ingredientIds,
        strength: recipe.strength,
        timestamp: Date.now(),
        isFavorite: false,
    };
}

export function saveIdea(idea: Idea) {
    if (typeof window === 'undefined') return;

    const saved = getSavedIdeas();
    saved.push(idea);
    localStorage.setItem('savedIdeas', JSON.stringify(saved));
}

export function getSavedIdeas(): Idea[] {
    if (typeof window === 'undefined') return [];

    const saved = localStorage.getItem('savedIdeas');
    return saved ? JSON.parse(saved) : [];
}

export function deleteIdea(id: string) {
    if (typeof window === 'undefined') return;

    const saved = getSavedIdeas();
    const filtered = saved.filter(idea => idea.id !== id);
    localStorage.setItem('savedIdeas', JSON.stringify(filtered));
}

export function toggleFavorite(id: string) {
    if (typeof window === 'undefined') return;

    const saved = getSavedIdeas();
    const updated = saved.map(idea =>
        idea.id === id ? { ...idea, isFavorite: !idea.isFavorite } : idea
    );
    localStorage.setItem('savedIdeas', JSON.stringify(updated));
}
