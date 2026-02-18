import { Component, inject, computed } from '@angular/core';
import { BasketService } from '../basket/basket';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './menu.html',
})
export class Menu {
  // On "injecte" le service du panier
  private basketService = inject(BasketService);

  // On crée une variable qui lit le nombre d'articles dans le service
  numberOfItems = this.basketService.count;
}