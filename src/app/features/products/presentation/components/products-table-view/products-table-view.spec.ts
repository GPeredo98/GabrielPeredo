import { ComponentFixture, TestBed } from '@angular/core/testing';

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
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
