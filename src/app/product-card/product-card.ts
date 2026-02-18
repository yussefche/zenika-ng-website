import { Component, input, output } from '@angular/core';
import { Product } from '../product/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCardComponent {
  // On reçoit le produit depuis le composant parent (App)
  product = input.required<Product>();
  
  // On prévient le parent quand on clique sur le bouton
  addToBasket = output<Product>();
}