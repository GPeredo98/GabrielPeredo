import { Component, OnInit } from '@angular/core';
import { ProductsTableView } from '@features/products/presentation/components/products-table-view/products-table-view';
import { ProductsFacade } from '@features/products/application/facades/products.facade';
import { ConfirmationModalView } from '@shared/components/confirmation-modal-view/confirmation-modal-view';
import { Router } from '@angular/router';
import { FormMode } from '@shared/enums/form-mode.enum';
import { Product } from '@features/products/domain/entities/product.entity';

@Component({
  selector: 'bp-products-table-page',
  imports: [ProductsTableView, ConfirmationModalView],
  template: `
    <bp-products-table-view
      [products]="productsFacade.products()"
      (openForm)="onOpenForm($event)"
      (confirmDeleteProduct)="onConfirmDeleteProduct($event)">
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
  private _selectedProductId: string | null = null;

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

  onConfirmDeleteProduct(product: Product) {
    this.showDeleteConfirmation = true;
    this._selectedProductId = product.id;
  }

  onDeleteProduct() {
    if (!this._selectedProductId) {
      console.error('No product selected for deletion');
      return;
    }
    this.productsFacade.deleteProduct(this._selectedProductId).subscribe(() => {
      this.showDeleteConfirmation = false;
    });
  }

}