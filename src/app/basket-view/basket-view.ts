import { Component, inject, signal } from '@angular/core';
import { BasketService } from '../basket/basket'; 
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CheckoutFormComponent } from '../basket/checkout-form/checkout-form';
@Component({
  selector: 'app-basket-view',
  standalone: true,
  imports: [CurrencyPipe, RouterLink,CheckoutFormComponent],
  templateUrl: './basket-view.html',
  styleUrl: './basket-view.css'
})
export class BasketViewComponent {
  // On branche la page au service
  private basketService = inject(BasketService);

  // On récupère les données
  items = this.basketService.items;
  total = this.basketService.total;
   // Interrupteur pour afficher le formulaire
  showCheckout = signal(false);

  // Fonction appelée quand on clique sur le bouton "Commander"
  goToCheckout() {
    this.showCheckout.set(true);
  }
}