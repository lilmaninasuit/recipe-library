export interface Recipe {
  id: string;
  title: string;
  category: string;
  prepTimeMin: number;
  ingredients: string[];
  steps: string;
  favorite: boolean;
  photo?: string;
}
