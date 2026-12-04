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
    const names = this.recipeService
      .recipes()
      .map((r) => r.category.trim())
      .filter((c) => c !== '');
    return [...new Set(names)].sort((a, b) => a.localeCompare(b, 'cs'));
  });

  protected readonly activeCategory = computed(() => {
    const selected = this.selectedCategory();
    return selected !== null && this.categories().includes(selected) ? selected : null;
  });

  protected readonly filteredRecipes = computed(() => {
    const category = this.activeCategory();
    const list = this.recipeService.recipes();
    return category === null ? list : list.filter((r) => r.category.trim() === category);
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