import { Injectable, signal, computed } from '@angular/core';
import { BasketItem } from './basket-item';

@Injectable({
  providedIn: 'root'
})
export class BasketService {
  // Liste privée des articles (Signal)
  private _items = signal<BasketItem[]>([]);

  // Liste publique en lecture seule
  items = this._items.asReadonly();

  // Nombre d'articles (Calculé automatiquement)
  count = computed(() => this.items().length);

  // Total du prix (Calculé automatiquement)
  total = computed(() => this.items().reduce((acc, item) => acc + item.price, 0));

  addItem(item: BasketItem) {
    this._items.update(currentItems => [...currentItems, item]);
  }
  clearBasket() {
  this._items.set([]);
}
}