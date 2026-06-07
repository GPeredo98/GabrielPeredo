import { Component, OnInit } from '@angular/core';
import { ProductsTableView } from '@features/products/presentation/components/products-table-view/products-table-view';
import { ProductsFacade } from '@features/products/application/facades/products.facade';
import { ConfirmationModalView } from '@shared/components/confirmation-modal-view/confirmation-modal-view';

@Component({
  selector: 'bp-products-table-page',
  imports: [ProductsTableView, ConfirmationModalView],
  template: `
    <bp-products-table-view
      [products]="productsFacade.products()"
      (openForm)="onOpenForm($event)"
      (deleteProduct)="showDeleteConfirmation = true">
    </bp-products-table-view>
    <bp-confirmation-modal-view
      [showModal]="showDeleteConfirmation"
      (close)="showDeleteConfirmation = false"
      (confirm)="onDeleteProduct()">
    </bp-confirmation-modal-view>
  `
})
export class ProductsTablePage implements OnInit {

  public currentView: 'table' | 'form' = 'table';
  public showDeleteConfirmation = false;

  constructor(
    public readonly productsFacade: ProductsFacade
  ) { }

  ngOnInit(): void {
    this.productsFacade.loadProducts();
  }

  onOpenForm(event: { mode: string, product?: any }) {
    this.currentView = 'form';
  }

  onBack() {
    this.currentView = 'table';
  }

  onCreateProduct(product: any) {
    this.currentView = 'table';
    this.productsFacade.createProduct(product);
  }

  onDeleteProduct() {
    this.showDeleteConfirmation = true;
  }

}