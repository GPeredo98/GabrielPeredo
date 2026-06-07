import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '@features/products/domain/entities/product.entity';
import { FormMode } from '@shared/enums/form-mode.enum';

@Component({
  selector: 'bp-products-form-view',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './products-form-view.html',
  styleUrl: './products-form-view.scss',
})
export class ProductsFormView implements OnChanges {

  @Input() formMode: FormMode = FormMode.CREATE;
  @Input() product: Product | null = null;

  @Output() createProduct = new EventEmitter<Product>();
  @Output() updateProduct = new EventEmitter<Product>();

  private _initialProduct: Product | null = null;

  public readonly CREATE = FormMode.CREATE;
  public readonly UPDATE = FormMode.UPDATE;

  public productForm: FormGroup;

  constructor(private readonly _formBuilder: FormBuilder) {
    this.productForm = this._formBuilder.group({
      id: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
      name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
      logo: ['', [Validators.required]],
      dateRelease: ['', [Validators.required]],
      dateRevision: ['', [Validators.required]],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product']) {
      this.loadProductInForm();
    }
  }

  public isFieldInvalid(fieldName: string): boolean {
    const control = this.productForm.get(fieldName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  public getFieldError(fieldName: string): string {
    const control = this.productForm.get(fieldName);

    if (!control || !this.isFieldInvalid(fieldName)) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Este campo es obligatorio.';
    }

    if (control.hasError('minlength')) {
      const requiredLength = control.getError('minlength').requiredLength;
      return `Debe tener al menos ${requiredLength} caracteres.`;
    }

    if (control.hasError('maxlength')) {
      const requiredLength = control.getError('maxlength').requiredLength;
      return `No puede exceder ${requiredLength} caracteres.`;
    }

    return 'El valor ingresado no es valido.';
  }

  public restartForm(): void {
    if (this.formMode === FormMode.UPDATE && this._initialProduct) {
      this.patchForm(this._initialProduct);
      this.productForm.markAsPristine();
      this.productForm.markAsUntouched();
      return;
    }

    this.productForm.reset({
      id: '',
      name: '',
      description: '',
      logo: '',
      dateRelease: '',
      dateRevision: '',
    });
  }

  public sendForm(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const formValue = this.productForm.getRawValue();
    const product: Product = {
      id: formValue.id ?? '',
      name: formValue.name ?? '',
      description: formValue.description ?? '',
      logo: formValue.logo ?? '',
      dateRelease: new Date(formValue.dateRelease ?? ''),
      dateRevision: new Date(formValue.dateRevision ?? ''),
    };

    if (this.formMode === FormMode.UPDATE) {
      this.updateProduct.emit(product);
      return;
    }

    this.createProduct.emit(product);
  }

  private loadProductInForm(): void {
    if (!this.product) {
      return;
    }

    this._initialProduct = this.product;
    this.patchForm(this.product);
    this.productForm.markAsPristine();
    this.productForm.markAsUntouched();
  }

  private patchForm(product: Product): void {
    this.productForm.patchValue({
      id: product.id,
      name: product.name,
      description: product.description,
      logo: product.logo,
      dateRelease: this.toDateInputValue(product.dateRelease),
      dateRevision: this.toDateInputValue(product.dateRevision),
    });
  }

  private toDateInputValue(date: Date): string {
    return new Date(date).toISOString().split('T')[0];
  }

}
