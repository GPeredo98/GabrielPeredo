import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ProductsFacade } from '@features/products/application/facades/products.facade';
import { Product } from '@features/products/domain/entities/product.entity';
import { FormMode } from '@shared/enums/form-mode.enum';

import { ProductsFormPage } from './products-form-page';

describe('ProductsFormPage', () => {
  let component: ProductsFormPage;
  let fixture: ComponentFixture<ProductsFormPage>;
  let routeId: string | null = null;
  const productsFacadeMock = {
    isSaving: () => false,
    getProduct: () => undefined,
    loadProducts: jest.fn(),
    createProduct: jest.fn(() => of(undefined)),
    updateProduct: jest.fn(() => of(undefined)),
  };

  const routerMock = {
    navigate: jest.fn(),
  };

  const activatedRouteMock = {
    snapshot: {
      paramMap: {
        get: () => routeId,
      },
    },
  };

  beforeEach(async () => {
    routeId = null;
    jest.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [ProductsFormPage],
      providers: [
        { provide: ProductsFacade, useValue: productsFacadeMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize in create mode when id route param is missing', () => {
    expect(component.formMode).toBe(FormMode.CREATE);
  });

  it('should initialize in update mode and load products when product is not cached', () => {
    routeId = 'EDIT-99';
    fixture = TestBed.createComponent(ProductsFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.formMode).toBe(FormMode.UPDATE);
    expect(productsFacadeMock.loadProducts).toHaveBeenCalled();
  });

  it('should call createProduct in create mode', () => {
    const payload = {
      id: 'P-1',
      name: 'Producto uno',
      description: 'Descripcion valida uno',
      logo: 'logo',
      dateRelease: '2026-06-06',
      dateRevision: '2027-06-06',
    } as unknown as Product;

    component.onSubmitForm(payload);

    expect(productsFacadeMock.createProduct).toHaveBeenCalledWith(payload);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/products']);
  });

  it('should call updateProduct in update mode', () => {
    component.formMode = FormMode.UPDATE;
    (component as any)._editingProductId = 'EDIT-1';
    const payload = {
      id: 'EDIT-1',
      name: 'Producto editado',
      description: 'Descripcion valida dos',
      logo: 'logo',
      dateRelease: '2026-06-06',
      dateRevision: '2027-06-06',
    } as unknown as Product;

    component.onSubmitForm(payload);

    expect(productsFacadeMock.updateProduct).toHaveBeenCalledWith('EDIT-1', payload);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/products']);
  });

  it('should alert when request fails', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => undefined);
    productsFacadeMock.createProduct.mockReturnValueOnce(throwError(() => new Error('boom')));

    component.onSubmitForm({
      id: 'P-1',
      name: 'Producto uno',
      description: 'Descripcion valida uno',
      logo: 'logo',
      dateRelease: '2026-06-06',
      dateRevision: '2027-06-06',
    } as unknown as Product);

    expect(alertSpy).toHaveBeenCalled();
    alertSpy.mockRestore();
  });
});
