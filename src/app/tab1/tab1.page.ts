import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heart, heartOutline, trashOutline } from 'ionicons/icons';

import { RecipeService } from '../services/recipe.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
  ],
})
export class Tab1Page {
  protected readonly recipeService = inject(RecipeService);

  constructor() {
    addIcons({ heart, heartOutline, trashOutline });
  }

  toggleFavorite(id: string): void {
    void this.recipeService.toggleFavorite(id);
  }

  remove(id: string): void {
    void this.recipeService.remove(id);
  }
}