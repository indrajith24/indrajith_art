import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product';
import { Card } from '../card/card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, Card],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products implements OnInit {

  products: any[] = [];

  constructor(private productService: ProductService,private cdr:ChangeDetectorRef) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((data: any) => {
      this.products = data;
      this.cdr.detectChanges();
    });
  }
}