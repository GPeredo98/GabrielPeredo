import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormMode } from '@shared/enums/form-mode.enum';

import { ProductsFormView } from './products-form-view';

describe('ProductsFormView', () => {
  let component: ProductsFormView;
  let fixture: ComponentFixture<ProductsFormView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsFormView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsFormView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should auto-calculate dateRevision when dateRelease changes', () => {
    component.productForm.get('dateRelease')?.setValue('2026-06-06');
    expect(component.productForm.get('dateRevision')?.value).toBe('2027-06-06');
  });

  it('should emit submitForm when form is valid', () => {
    const emitSpy = jest.spyOn(component.submitForm, 'emit');
    const today = component.today;

    component.productForm.get('id')?.setValue('P-001');
    component.productForm.get('name')?.setValue('Producto de prueba');
    component.productForm.get('description')?.setValue('Descripcion suficientemente larga');
    component.productForm.get('logo')?.setValue('https://example.com/logo.png');
    component.productForm.get('dateRelease')?.setValue(today);

    component.sendForm();

    expect(emitSpy).toHaveBeenCalled();
    expect(component.isSubmitting).toBe(true);
  });

  it('should mark controls as touched when form is invalid', () => {
    component.sendForm();
    expect(component.productForm.get('id')?.touched).toBe(true);
    expect(component.productForm.get('name')?.touched).toBe(true);
  });

  it('should load initial value on changes and reset in update mode', () => {
    component.formMode = FormMode.UPDATE;
    component.initialValue = {
      id: 'ID-1',
      name: 'Nombre inicial',
      description: 'Descripcion inicial valida',
      logo: 'https://example.com/a.png',
      dateRelease: '2026-06-06',
      dateRevision: '2027-06-06',
    } as any;

    component.ngOnChanges({
      initialValue: {
        currentValue: component.initialValue,
        previousValue: undefined,
        firstChange: true,
        isFirstChange: () => true,
      },
    });

    component.productForm.get('name')?.setValue('Cambio temporal');
    component.restartForm();

    expect(component.productForm.get('name')?.value).toBe('Nombre inicial');
  });

  it('should return proper error messages', () => {
    const idControl = component.productForm.get('id');
    idControl?.setValue('');
    idControl?.markAsTouched();
    expect(component.getFieldError('id')).toContain('obligatorio');

    idControl?.setValue('ab');
    expect(component.getFieldError('id')).toContain('al menos');

    idControl?.setValue('12345678901');
    expect(component.getFieldError('id')).toContain('No puede exceder');
  });

  it('should return past-date error when dateRelease is in the past', () => {
    component.productForm.get('dateRelease')?.setValue('2000-01-01');
    component.productForm.get('dateRelease')?.markAsTouched();
    expect(component.getFieldError('dateRelease')).toContain('no debe ser anterior');
  });
});
