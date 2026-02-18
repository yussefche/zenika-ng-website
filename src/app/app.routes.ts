import { Routes } from '@angular/router';
import { Catalog } from './catalog/catalog';
import { BasketViewComponent } from './basket-view/basket-view'; 

export const routes: Routes = [
  { path: 'catalog', component: Catalog },
  { path: 'basket', component: BasketViewComponent  },
  { path: '', redirectTo: 'catalog', pathMatch: 'full' }, 
];