import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

import type { Recipe } from '../models/recipe';

const STORAGE_KEY = 'recipes';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private readonly _recipes = signal<Recipe[]>([]);
  readonly recipes = this._recipes.asReadonly();

  constructor() {
    void this.load();
  }

  private async load(): Promise<void> {
    const { value } = await Preferences.get({ key: STORAGE_KEY });
    if (value) {
      this._recipes.set(JSON.parse(value) as Recipe[]);
    }
  }

  private async persist(): Promise<void> {
    await Preferences.set({
      key: STORAGE_KEY,
      value: JSON.stringify(this._recipes()),
    });
  }

  async add(data: Omit<Recipe, 'id' | 'favorite'>): Promise<void> {
    const recipe: Recipe = { ...data, id: crypto.randomUUID(), favorite: false };
    this._recipes.update((list) => [recipe, ...list]);
    await this.persist();
  }

  async remove(id: string): Promise<void> {
    this._recipes.update((list) => list.filter((r) => r.id !== id));
    await this.persist();
  }

  async toggleFavorite(id: string): Promise<void> {
    this._recipes.update((list) =>
      list.map((r) => (r.id === id ? { ...r, favorite: !r.favorite } : r)),
    );
    await this.persist();
  }
}