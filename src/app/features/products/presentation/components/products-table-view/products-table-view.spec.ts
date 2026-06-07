import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormMode } from '@shared/enums/form-mode.enum';
import { Product } from '@features/products/domain/entities/product.entity';

import { ProductsTableView } from './products-table-view';

describe('ProductsTableView', () => {
  let component: ProductsTableView;
  let fixture: ComponentFixture<ProductsTableView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsTableView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsTableView);
    component = fixture.componentInstance;
    component.products = [
      {
        id: 'P1',
        name: 'Cuenta Ahorro',
        description: 'Descripcion uno',
        logo: 'logo1',
        dateRelease: '2026-06-06' as any,
        dateRevision: '2027-06-06' as any,
      },
      {
        id: 'P2',
        name: 'Tarjeta Gold',
        description: 'Descripcion dos',
        logo: 'logo2',
        dateRelease: '2026-06-07' as any,
        dateRevision: '2027-06-07' as any,
      },
    ];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter products by search term and reset page', () => {
    component.currentPage = 2;
    component.searchTerm = 'tarjeta';

    expect(component.currentPage).toBe(1);
    expect(component.filteredProducts.length).toBe(1);
    expect(component.filteredProducts[0].id).toBe('P2');
  });

  it('should emit create action', () => {
    const emitSpy = jest.spyOn(component.openForm, 'emit');
    component.addProduct();
    expect(emitSpy).toHaveBeenCalledWith({ mode: FormMode.CREATE });
  });

  it('should open edit and delete actions', () => {
    const product = component.products[0] as Product;
    const openSpy = jest.spyOn(component.openForm, 'emit');
    const deleteSpy = jest.spyOn(component.confirmDeleteProduct, 'emit');

    component.editProduct(product);
    component.removeProduct(product);

    expect(openSpy).toHaveBeenCalledWith({ mode: FormMode.UPDATE, product });
    expect(deleteSpy).toHaveBeenCalledWith(product);
  });

  it('should navigate pagination boundaries safely', () => {
    component.pageSize = 1;
    component.currentPage = 1;
    component.previousPage();
    expect(component.currentPage).toBe(1);

    component.nextPage();
    expect(component.currentPage).toBe(2);

    component.nextPage();
    expect(component.currentPage).toBe(2);
  });

  it('should close menu when clicking outside container', () => {
    component.openMenuProductId = 'P1';
    component.tableContainer = {
      nativeElement: {
        contains: () => false,
      },
    } as any;

    component.onDocumentClick({ target: document.createElement('div') } as any);

    expect(component.openMenuProductId).toBeNull();
  });

  it('should keep menu when clicking inside container', () => {
    component.openMenuProductId = 'P1';
    component.tableContainer = {
      nativeElement: {
        contains: () => true,
      },
    } as any;

    component.onDocumentClick({ target: document.createElement('div') } as any);

    expect(component.openMenuProductId).toBe('P1');
  });
});
