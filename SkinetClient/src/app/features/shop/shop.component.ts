import { Component, inject, OnInit, signal } from '@angular/core';
import { ShopService } from '../../core/services/shop.service';
import { Product } from '../../shared/models/product';
import { MatCard } from '@angular/material/card';
import { ProductItemComponent } from './product-item/product-item.component';

@Component({
  selector: 'app-shop',
  imports: [
    MatCard,
    ProductItemComponent
],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent implements OnInit{
 private shopService = inject(ShopService);
  products = signal<Product[]>([]);

  ngOnInit(): void {
    this.shopService.getProducts().subscribe({
      next: response => this.products.set(response.data),
      error: error => console.log(error),
    })
  }
}
