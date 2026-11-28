import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
} from '@ionic/angular';

import { RecipeService } from '../services/recipe.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton,
  ],
})
export class Tab2Page {
  private readonly recipeService = inject(RecipeService);
  private readonly router = inject(Router);

  title = '';
  category = '';
  prepTimeMin = 30;
  ingredientsText = '';
  steps = '';

  get isValid(): boolean {
    return this.title.trim().length > 0 && this.ingredientsText.trim().length > 0;
  }

  async save(): Promise<void> {
    if (!this.isValid) {
      return;
    }
    await this.recipeService.add({
      title: this.title.trim(),
      category: this.category.trim() || 'Ostatní',
      prepTimeMin: Number(this.prepTimeMin) || 0,
      ingredients: this.ingredientsText
        .split('\n')
        .map((i) => i.trim())
        .filter((i) => i.length > 0),
      steps: this.steps.trim(),
    });
    this.reset();
    await this.router.navigateByUrl('/tabs/tab1');
  }

  private reset(): void {
    this.title = '';
    this.category = '';
    this.prepTimeMin = 30;
    this.ingredientsText = '';
    this.steps = '';
  }
}
