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
      [initialValue]="initialFormValue"
      [saving]="productsFacade.isSaving()"
      (submitForm)="onSubmitForm($event)">
    </bp-products-form-view>
  `
})
export class ProductsFormPage implements OnInit {

  public formMode: FormMode = FormMode.CREATE;
  public initialFormValue: Product | undefined;
  private _editingProductId: string | undefined;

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
        this.initialFormValue = product;
      }
    });
  }

  ngOnInit(): void {
    const id = this._activatedRoute.snapshot.paramMap.get('id');
    if (!id) {
      this.formMode = FormMode.CREATE;
      return;
    }
    this._editingProductId = id;
    this.formMode = FormMode.UPDATE;
    const product = this.productsFacade.getProduct(id);

    if (product) {
      this.initialFormValue = product;
      return;
    }

    this.productsFacade.loadProducts();
  }

  public onSubmitForm(formValue: Product) {
    const product = formValue;

    const request$ = this.formMode === FormMode.UPDATE
      ? this.productsFacade.updateProduct(this._editingProductId ?? product.id, product)
      : this.productsFacade.createProduct(product);

    request$.subscribe({
      next: () => {
        this._router.navigate(['/products']);
      },
      error: (err) => {
        alert(err);
      }
    });
  }
}
