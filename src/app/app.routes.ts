import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Contact } from './contact/contact';
import { Productdetails } from './productdetails/productdetails';


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  { path: 'products/:id', component: Productdetails },
  { path: 'contact', component: Contact }
  
];