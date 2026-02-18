import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BasketService } from '../basket';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-checkout-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './checkout-form.html'
})
export class CheckoutFormComponent {
  private basketService = inject(BasketService);

  // Nos interrupteurs (Signals)
  isSuccess = signal(false);
  isError = signal(false);
  orderNumber = signal(0);

  onSubmit(formValue: any) {
    // Quand on clique sur Valider :
    this.isSuccess.set(true); // On affiche le succès
    this.orderNumber.set(Math.floor(Math.random() * 1000)); // Numéro de commande au hasard
    this.basketService.clearBasket(); // On vide le panier
  }
}