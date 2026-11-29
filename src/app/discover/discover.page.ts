import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonSearchbar,
  IonSpinner,
  IonThumbnail,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { MealDbService } from '../services/mealdb.service';
import type { MealResult } from '../services/mealdb.service';
import { RecipeService } from '../services/recipe.service';

@Component({
  selector: 'app-discover',
  templateUrl: 'discover.page.html',
  imports: [
    FormsModule,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonSearchbar,
    IonSpinner,
    IonThumbnail,
    IonTitle,
    IonToolbar,
  ],
})
export class DiscoverPage {
  private readonly mealDb = inject(MealDbService);
  private readonly recipeService = inject(RecipeService);
  private readonly searchbar = viewChild(IonSearchbar);

  query = '';
  protected readonly results = signal<MealResult[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly searched = signal(false);
  protected readonly added = signal<string[]>([]);

  async search(): Promise<void> {
    const q = this.query.trim();
    if (!q) {
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    try {
      this.results.set(await this.mealDb.search(q));
      this.searched.set(true);
    } catch {
      this.results.set([]);
      this.error.set('Recepty se nepodařilo načíst. Zkontroluj připojení a zkus to znovu.');
    } finally {
      this.loading.set(false);
    }
  }

  async add(result: MealResult): Promise<void> {
    await this.recipeService.add(result.recipe);
    this.added.update((ids) => [...ids, result.externalId]);
  }

  isAdded(result: MealResult): boolean {
    return this.added().includes(result.externalId);
  }
  
  ionViewDidEnter(): void {
    void this.searchbar()?.setFocus();
  }
}