import { Component } from '@angular/core';
import { ProductsFormView } from '../../components/products-form-view/products-form-view';

@Component({
  selector: 'bp-products-form-page',
  imports: [ProductsFormView],
  template: `
    <bp-products-form-view
      (back)="onBack()"
      (createProduct)="onCreateProduct($event)">
    </bp-products-form-view>
  `
})
export class ProductsFormPage {

  onBack() {
  }

  onCreateProduct(product: any) {
  }
}
