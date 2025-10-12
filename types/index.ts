export interface Ingredient {
  id: string;
  name: string;
  icon: string;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  strength: number;
  category: string;
  timestamp: number;
  isFavorite?: boolean;
}

export interface Category {
  id: string;
  name: string;
}
