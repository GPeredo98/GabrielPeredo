import { Component, OnInit } from '@angular/core';
import { ProductsTable } from '../../components/products-table/products-table';
import { ProductsFacade } from '../../../application/facades/products.facade';
import { ProductsForm } from "../../components/products-form/products-form";

@Component({
  selector: 'bp-products-page',
  imports: [ProductsTable, ProductsForm],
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
