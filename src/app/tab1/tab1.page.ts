import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heart, heartOutline, search, trashOutline } from 'ionicons/icons';

import { RecipeService } from '../services/recipe.service';

function normalize(category: string): string {
  return category.trim().toLocaleLowerCase('cs');
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  imports: [
    RouterLink,
    IonButton,
    IonButtons,
    IonChip,
    IonContent,
    IonHeader,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonTitle,
    IonToolbar,
  ],
})
export class Tab1Page {
  protected readonly recipeService = inject(RecipeService);

  private readonly selectedCategory = signal<string | null>(null);

    protected readonly categories = computed(() => {
    const byKey = new Map<string, string>();
    for (const recipe of this.recipeService.recipes()) {
      const name = recipe.category.trim();
      const key = normalize(name);
      if (key !== '' && !byKey.has(key)) {
        byKey.set(key, name.charAt(0).toLocaleUpperCase('cs') + name.slice(1));
      }
    }
    return [...byKey]
      .map(([key, label]) => ({ key, label }))
      .sort((a, b) => a.label.localeCompare(b.label, 'cs'));
  });

  protected readonly activeCategory = computed(() => {
    const selected = this.selectedCategory();
    return selected !== null && this.categories().some((c) => c.key === selected) ? selected : null;
  });

  protected readonly filteredRecipes = computed(() => {
    const category = this.activeCategory();
    const list = this.recipeService.recipes();
    return category === null ? list : list.filter((r) => normalize(r.category) === category);
  });

  constructor() {
    addIcons({ heart, heartOutline, search, trashOutline });
  }

  selectCategory(category: string | null): void {
    this.selectedCategory.set(category);
  }

  toggleFavorite(id: string): void {
    void this.recipeService.toggleFavorite(id);
  }

  remove(id: string): void {
    void this.recipeService.remove(id);
  }
}