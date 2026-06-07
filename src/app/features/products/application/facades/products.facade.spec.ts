import { of, throwError } from 'rxjs';
import { Product } from '../../domain/entities/product.entity';
import { ProductsFacade } from './products.facade';

describe('ProductsFacade', () => {
  const productA: Product = {
    id: 'A',
    name: 'A',
    description: 'Desc A',
    logo: 'logo-a',
    dateRelease: '2026-06-06' as any,
    dateRevision: '2027-06-06' as any,
  };

  const productB: Product = {
    id: 'B',
    name: 'B',
    description: 'Desc B',
    logo: 'logo-b',
    dateRelease: '2026-06-07' as any,
    dateRevision: '2027-06-07' as any,
  };

  const getProductsUseCase = {
    execute: jest.fn(),
  };

  const createProductUseCase = {
    execute: jest.fn(),
  };

  const updateProductUseCase = {
    execute: jest.fn(),
  };

  const deleteProductUseCase = {
    execute: jest.fn(),
  };

  let facade: ProductsFacade;

  beforeEach(() => {
    jest.clearAllMocks();
    facade = new ProductsFacade(
      getProductsUseCase as any,
      createProductUseCase as any,
      updateProductUseCase as any,
      deleteProductUseCase as any,
    );
  });

  it('loads products successfully', () => {
    getProductsUseCase.execute.mockReturnValue(of([productA]));

    facade.loadProducts();

    expect(facade.products()).toEqual([productA]);
    expect(facade.isLoading()).toBe(false);
  });

  it('handles load products error', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    getProductsUseCase.execute.mockReturnValue(throwError(() => new Error('load error')));

    facade.loadProducts();

    expect(facade.isLoading()).toBe(false);
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('gets product by id', () => {
    getProductsUseCase.execute.mockReturnValue(of([productA, productB]));
    facade.loadProducts();

    expect(facade.getProduct('B')).toEqual(productB);
    expect(facade.getProduct('X')).toBeUndefined();
  });

  it('creates product and updates state', (done) => {
    createProductUseCase.execute.mockReturnValue(of(productA));

    facade.createProduct(productA).subscribe({
      next: () => {
        expect(facade.products()).toEqual([productA]);
        expect(facade.isSaving()).toBe(false);
        done();
      },
      error: done,
    });
  });

  it('handles create product error', (done) => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    createProductUseCase.execute.mockReturnValue(throwError(() => new Error('create error')));

    facade.createProduct(productA).subscribe({
      next: () => done(new Error('Expected error')),
      error: () => {
        expect(facade.isSaving()).toBe(false);
        expect(errorSpy).toHaveBeenCalled();
        errorSpy.mockRestore();
        done();
      },
    });
  });

  it('updates product in state', (done) => {
    getProductsUseCase.execute.mockReturnValue(of([productA, productB]));
    facade.loadProducts();

    const updated = { ...productA, name: 'A2' };
    updateProductUseCase.execute.mockReturnValue(of(updated));

    facade.updateProduct('A', updated).subscribe({
      next: () => {
        expect(facade.products()[0].name).toBe('A2');
        expect(facade.products()[1]).toEqual(productB);
        expect(facade.isSaving()).toBe(false);
        done();
      },
      error: done,
    });
  });

  it('handles update product error', (done) => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    updateProductUseCase.execute.mockReturnValue(throwError(() => new Error('update error')));

    facade.updateProduct('A', productA).subscribe({
      next: () => done(new Error('Expected error')),
      error: () => {
        expect(facade.isSaving()).toBe(false);
        expect(errorSpy).toHaveBeenCalled();
        errorSpy.mockRestore();
        done();
      },
    });
  });

  it('deletes product from state', (done) => {
    getProductsUseCase.execute.mockReturnValue(of([productA, productB]));
    facade.loadProducts();
    deleteProductUseCase.execute.mockReturnValue(of(undefined));

    facade.deleteProduct('A').subscribe({
      next: () => {
        expect(facade.products()).toEqual([productB]);
        done();
      },
      error: done,
    });
  });

  it('handles delete product error', (done) => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    deleteProductUseCase.execute.mockReturnValue(throwError(() => new Error('delete error')));

    facade.deleteProduct('A').subscribe({
      next: () => done(new Error('Expected error')),
      error: () => {
        expect(errorSpy).toHaveBeenCalled();
        errorSpy.mockRestore();
        done();
      },
    });
  });
});
