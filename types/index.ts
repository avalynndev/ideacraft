export interface Ingredient {
    id: string;
    name: string;
    color: string;
    icon: string;
}

export interface Idea {
    id: string;
    title: string;
    description: string;
    ingredients: string[];
    strength: number;
    timestamp: number;
    isFavorite?: boolean;
}

export interface IdeaRecipe {
    ingredients: string[];
    title: string;
    description: string;
    strength: number;
}
