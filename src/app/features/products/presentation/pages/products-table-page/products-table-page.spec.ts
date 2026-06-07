import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { ProductsFacade } from '@features/products/application/facades/products.facade';
import { FormMode } from '@shared/enums/form-mode.enum';

import { ProductsTablePage } from './products-table-page';

describe('ProductsTablePage', () => {
  let component: ProductsTablePage;
  let fixture: ComponentFixture<ProductsTablePage>;
  const productsFacadeMock = {
    products: () => [],
    isLoading: () => false,
    loadProducts: jest.fn(),
    deleteProduct: jest.fn(() => of(undefined)),
  };

  const routerMock = {
    navigate: jest.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsTablePage],
      providers: [
        { provide: ProductsFacade, useValue: productsFacadeMock },
        { provide: Router, useValue: routerMock },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsTablePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products on init', () => {
    expect(productsFacadeMock.loadProducts).toHaveBeenCalled();
  });

  it('should navigate to add/edit depending on mode', () => {
    component.onOpenForm({ mode: FormMode.CREATE });
    expect(routerMock.navigate).toHaveBeenCalledWith(['/products/add']);

    component.onOpenForm({ mode: FormMode.UPDATE, product: { id: 'P1' } });
    expect(routerMock.navigate).toHaveBeenCalledWith(['/products/edit', 'P1']);
  });

  it('should open modal with selected product', () => {
    component.onConfirmDeleteProduct({ id: 'P1', name: 'X' } as any);
    expect(component.showDeleteConfirmation).toBe(true);
    expect(component.confirmationMessage).toContain('X');
  });

  it('should not delete when no product is selected', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    component.selectedProduct = undefined;
    component.onDeleteProduct();
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('should delete selected product and close modal', () => {
    component.selectedProduct = { id: 'P9', name: 'Y' } as any;
    component.onDeleteProduct();
    expect(productsFacadeMock.deleteProduct).toHaveBeenCalledWith('P9');
    expect(component.showDeleteConfirmation).toBe(false);
  });
});
