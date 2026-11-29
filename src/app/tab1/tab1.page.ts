import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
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
import { heart, heartOutline, search, trashOutline } from 'ionicons/icons';

import { RecipeService } from '../services/recipe.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  imports: [
    RouterLink,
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
export class Tab1Page {
  protected readonly recipeService = inject(RecipeService);

  constructor() {
    addIcons({ heart, heartOutline, search, trashOutline });
  }

  toggleFavorite(id: string): void {
    void this.recipeService.toggleFavorite(id);
  }

  remove(id: string): void {
    void this.recipeService.remove(id);
  }
}