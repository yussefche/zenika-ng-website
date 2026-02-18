import { Component, inject, OnInit } from '@angular/core'; // Ajoute OnInit
import { ProductCardComponent } from '../product-card/product-card';
import { CatalogService } from './catalog.service'; // On importe le service
import { BasketService } from '../basket/basket';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [ProductCardComponent, RouterLink],
  templateUrl: './catalog.html',
})
export class Catalog implements OnInit { // OnInit permet de lancer un code au démarrage
  private catalogService = inject(CatalogService);
  private basketService = inject(BasketService);

  // On utilise les produits du service (le livreur)
  products = this.catalogService.products;
total = this.basketService.total;
  ngOnInit() {
    // Au moment où la page s'affiche, on demande au livreur d'aller chercher les produits
    this.catalogService.fetchProducts().subscribe();
  }

  handleAddToBasket(product: any) {
    this.basketService.addItem({
      id: product.id,
      title: product.title,
      price: product.price
    });
  }
}