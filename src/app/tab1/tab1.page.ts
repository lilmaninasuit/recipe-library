import { Component, inject } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonButton,
} from '@ionic/angular';

import { RecipeService } from '../services/recipe.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton],
})
export class Tab1Page {
  protected readonly recipeService = inject(RecipeService);

  addDemo(): void {
    void this.recipeService.add({
      title: 'Špagety carbonara',
      category: 'Těstoviny',
      prepTimeMin: 25,
      ingredients: ['špagety', 'vejce', 'slanina', 'parmazán'],
      steps: 'Uvař těstoviny, usmaž slaninu a vše promíchej s vejci a sýrem.',
    });
  }
}