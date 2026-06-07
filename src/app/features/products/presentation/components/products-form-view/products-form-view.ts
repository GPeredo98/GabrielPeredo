import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '@features/products/domain/entities/product.entity';
import { FormMode } from '@shared/enums/form-mode.enum';
import { pastDateValidator } from '@shared/validators/past-date.validator';

@Component({
  selector: 'bp-products-form-view',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './products-form-view.html',
  styleUrl: './products-form-view.scss',
})
export class ProductsFormView implements OnInit, OnChanges {

  @Input() formMode: FormMode = FormMode.CREATE;
  @Input() product: Product | null = null;
  @Input() saving = false;

  @Output() createProduct = new EventEmitter<Product>();
  @Output() updateProduct = new EventEmitter<Product>();

  private _initialProduct: Product | null = null;
  private _isSubmitting = false;

  public readonly CREATE = FormMode.CREATE;
  public readonly UPDATE = FormMode.UPDATE;

  public productForm: FormGroup;

  constructor(private readonly _formBuilder: FormBuilder) {
    this.productForm = this._formBuilder.group({
      id: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
      name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
      logo: ['', [Validators.required]],
      dateRelease: ['', [Validators.required, pastDateValidator()]],
      dateRevision: [{ value: '', disabled: true }, [Validators.required]],
    });
  }

  get today(): string {
    return new Date().toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.productForm.get('dateRelease')?.valueChanges.subscribe(releaseDate => {
      const revisionDate = releaseDate ? this._addOneYear(releaseDate) : '';
      this.productForm.get('dateRevision')?.setValue(revisionDate);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['saving']) {
      this._isSubmitting = this.saving;
    }

    if (changes['product']) {
      this._loadProductInForm();
    }
  }

  get isSubmitting(): boolean {
    return this.saving || this._isSubmitting;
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

    if (control.hasError('pastDate')) {
      const today = new Date().toISOString().split('T')[0];
      return `La fecha no debe ser anterior a ${today}.`;
    }

    return 'El valor ingresado no es valido.';
  }

  public restartForm(): void {
    if (this.isSubmitting) {
      return;
    }

    if (this.formMode === FormMode.UPDATE && this._initialProduct) {
      this._patchForm(this._initialProduct);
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

    this._isSubmitting = true;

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

  private _addOneYear(dateStr: string): string {
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    date.setFullYear(date.getFullYear() + 1);
    const newYear = date.getFullYear();
    const newMonth = String(date.getMonth() + 1).padStart(2, '0');
    const newDay = String(date.getDate()).padStart(2, '0');
    return `${newYear}-${newMonth}-${newDay}`;
  }

  private _loadProductInForm(): void {
    if (!this.product) {
      return;
    }

    this._initialProduct = this.product;
    this._patchForm(this.product);
    this.productForm.markAsPristine();
    this.productForm.markAsUntouched();
  }

  private _patchForm(product: Product): void {
    this.productForm.patchValue({
      id: product.id,
      name: product.name,
      description: product.description,
      logo: product.logo,
      dateRelease: this._toDateInputValue(product.dateRelease),
      dateRevision: this._toDateInputValue(product.dateRevision),
    });
  }

  private _toDateInputValue(date: Date): string {
    return new Date(date).toISOString().split('T')[0];
  }

}
