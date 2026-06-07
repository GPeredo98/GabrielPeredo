import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '@features/products/domain/entities/product.entity';
import { FormMode } from '@shared/enums/form-mode.enum';

@Component({
  selector: 'bp-products-form-view',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './products-form-view.html',
  styleUrl: './products-form-view.scss',
})
export class ProductsFormView {

  @Output() back = new EventEmitter<void>();
  @Output() createProduct = new EventEmitter<any>();

  public formMode: FormMode = FormMode.CREATE;

  public readonly CREATE = FormMode.CREATE;
  public readonly UPDATE = FormMode.UPDATE;

  private readonly _formBuilder = inject(FormBuilder);

  productForm = this._formBuilder.group({
    id: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
    name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    logo: ['', [Validators.required]],
    dateRelease: ['', [Validators.required]],
    dateRevision: ['', [Validators.required]],
  });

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
      // return `Debe tener al menos ${requiredLength} caracteres.`;
    }

    if (control.hasError('maxlength')) {
      const requiredLength = control.getError('maxlength').requiredLength;
      // return `No puede exceder ${requiredLength} caracteres.`;
    }

    return 'El valor ingresado no es valido.';
  }

  public restartForm(): void {
    this.productForm.reset();
  }

  public sendForm(): void {
    this.createProduct.emit(this.productForm.value);
    this.restartForm();
  }

}
