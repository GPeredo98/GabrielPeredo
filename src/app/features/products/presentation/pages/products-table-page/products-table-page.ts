import { Component, OnInit } from '@angular/core';
import { ProductsTableView } from '@features/products/presentation/components/products-table-view/products-table-view';
import { ProductsFacade } from '@features/products/application/facades/products.facade';
import { ConfirmationModalView } from '@shared/components/confirmation-modal-view/confirmation-modal-view';
import { Router } from '@angular/router';
import { FormMode } from '@shared/enums/form-mode.enum';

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

  public showDeleteConfirmation = false;

  constructor(
    public readonly productsFacade: ProductsFacade,
    private readonly _router: Router
  ) { }

  ngOnInit(): void {
    this.productsFacade.loadProducts();
  }

  onOpenForm(event: { mode: FormMode, product?: any }) {
    if (event.mode === FormMode.CREATE) {
      this._router.navigate(['/products/add']);
    } else if (event.mode === FormMode.UPDATE && event.product) {
      this._router.navigate(['/products/edit', event.product.id]);
    } else {
      console.error('Invalid form mode or missing product data');
    }
  }

  onBack() {
  }

  onDeleteProduct() {
    this.showDeleteConfirmation = true;
  }

}