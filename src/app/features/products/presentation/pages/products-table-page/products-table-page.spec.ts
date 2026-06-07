import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsTablePage } from './products-table-page';

describe('ProductsTablePage', () => {
  let component: ProductsTablePage;
  let fixture: ComponentFixture<ProductsTablePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsTablePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsTablePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
