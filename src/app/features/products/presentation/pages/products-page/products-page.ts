import { Component, OnInit } from '@angular/core';
import { ProductsTable } from '../../components/products-table/products-table';
import { ProductsFacade } from '../../../application/facades/products.facade';

@Component({
  selector: 'app-products-page',
  imports: [ProductsTable],
  templateUrl: './products-page.html',
  styleUrl: './products-page.scss',
})
export class ProductsPage implements OnInit {
  constructor(
    public readonly productsFacade: ProductsFacade
  ) { }

  ngOnInit(): void {
    this.productsFacade.loadProducts();
  }

}
