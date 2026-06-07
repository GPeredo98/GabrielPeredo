import { Component, effect, OnInit } from '@angular/core';
import { ProductsFormView } from '../../components/products-form-view/products-form-view';
import { ProductsFacade } from '@features/products/application/facades/products.facade';
import { ActivatedRoute, Router } from '@angular/router';
import { FormMode } from '@shared/enums/form-mode.enum';
import { Product } from '@features/products/domain/entities/product.entity';

@Component({
  selector: 'bp-products-form-page',
  imports: [ProductsFormView],
  template: `
    <bp-products-form-view
      [formMode]="formMode"
      [product]="selectedProduct"
      [saving]="productsFacade.isSaving()"
      (createProduct)="onCreateProduct($event)"
      (updateProduct)="onUpdateProduct($event)">
    </bp-products-form-view>
  `
})
export class ProductsFormPage implements OnInit {

  public formMode: FormMode = FormMode.CREATE;
  public selectedProduct: Product | null = null;
  private _editingProductId: string | null = null;

  constructor(
    public readonly productsFacade: ProductsFacade,
    private readonly _activatedRoute: ActivatedRoute,
    private readonly _router: Router
  ) {
    effect(() => {
      if (!this._editingProductId) {
        return;
      }

      const product = this.productsFacade.getProduct(this._editingProductId);
      if (product) {
        this.selectedProduct = product;
      }
    });
  }

  ngOnInit(): void {
    const id = this._activatedRoute.snapshot.paramMap.get('id');
    this._editingProductId = id;

    if (!id) {
      this.formMode = FormMode.CREATE;
      return;
    }

    this.formMode = FormMode.UPDATE;
    const product = this.productsFacade.getProduct(id);

    if (product) {
      this.selectedProduct = product;
      return;
    }

    this.productsFacade.loadProducts();
  }

  public onCreateProduct(product: Product) {
    this.productsFacade.createProduct(product).subscribe({
      next: () => {
        this._router.navigate(['/products']);
      },
      error: (err) => {
        alert(err);
      }
    });
  }

  public onUpdateProduct(product: Product) {
    const id = this._editingProductId ?? product.id;
    this.productsFacade.updateProduct(id, product).subscribe({
      next: () => {
        this._router.navigate(['/products']);
      },
      error: (err) => {
        alert(err);
      }
    });
  }
}
