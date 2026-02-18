import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../product/product';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private http = inject(HttpClient);
  
  // On crée un Signal pour stocker les produits qu'on va recevoir
  products = signal<Product[]>([]);

  fetchProducts() {
    // On contacte le serveur du prof
    return this.http.get<Product[]>('http://localhost:8080/api/products')
      .pipe(
        // Dès que les produits arrivent, on les met dans notre signal
        tap(data => this.products.set(data))
      );
  }
}