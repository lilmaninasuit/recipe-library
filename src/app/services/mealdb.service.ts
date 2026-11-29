import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import type { Recipe } from '../models/recipe';

type MealDto = Record<string, string | null>;

interface SearchResponse {
  meals: MealDto[] | null;
}

export interface MealResult {
  externalId: string;
  thumbnail: string;
  recipe: Omit<Recipe, 'id' | 'favorite'>;
}

const API_URL = 'https://www.themealdb.com/api/json/v1/1/search.php';

@Injectable({ providedIn: 'root' })
export class MealDbService {
  private readonly http = inject(HttpClient);

  async search(query: string): Promise<MealResult[]> {
    const response = await firstValueFrom(
      this.http.get<SearchResponse>(API_URL, { params: { s: query } }),
    );
    return (response.meals ?? []).map((dto) => this.toResult(dto));
  }

  private toResult(dto: MealDto): MealResult {
    const ingredients: string[] = [];
    for (let i = 1; i <= 20; i++) {
      const name = dto[`strIngredient${i}`]?.trim();
      const measure = dto[`strMeasure${i}`]?.trim();
      if (name) {
        ingredients.push(`${measure ?? ''} ${name}`.trim());
      }
    }
    return {
      externalId: dto['idMeal'] ?? '',
      thumbnail: dto['strMealThumb'] ?? '',
      recipe: {
        title: dto['strMeal'] ?? 'Bez názvu',
        category: dto['strCategory'] ?? 'Ostatní',
        prepTimeMin: 0,
        ingredients,
        steps: dto['strInstructions'] ?? '',
        photo: dto['strMealThumb'] ?? undefined,
      },
    };
  }
}