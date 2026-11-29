import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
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
import { heart, heartOutline } from 'ionicons/icons';

import { RecipeService } from '../services/recipe.service';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: 'recipe-detail.page.html',
  imports: [
    IonBackButton,
    IonButton,
    IonButtons,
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
export class RecipeDetailPage {
  private readonly recipeService = inject(RecipeService);
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');

  protected readonly recipe = computed(() =>
    this.recipeService.recipes().find((r) => r.id === this.id),
  );

  constructor() {
    addIcons({ heart, heartOutline });
  }

  toggleFavorite(): void {
    if (this.id) {
      void this.recipeService.toggleFavorite(this.id);
    }
  }
}