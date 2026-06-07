import { of } from 'rxjs';
import { CreateProductUseCase } from './create-product.use-case';
import { Product } from '../../domain/entities/product.entity';

describe('CreateProductUseCase', () => {
  const repository = {
    verifyExistingId: jest.fn(),
    create: jest.fn(),
  };

  const product: Product = {
    id: 'P1',
    name: 'Producto',
    description: 'Descripcion',
    logo: 'logo',
    dateRelease: '2026-06-06' as any,
    dateRevision: '2027-06-06' as any,
  };

  let useCase: CreateProductUseCase;

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new CreateProductUseCase(repository as any);
  });

  it('creates product when id does not exist', (done) => {
    repository.verifyExistingId.mockReturnValue(of(false));
    repository.create.mockReturnValue(of(product));

    useCase.execute(product).subscribe({
      next: (result) => {
        expect(repository.verifyExistingId).toHaveBeenCalledWith('P1');
        expect(repository.create).toHaveBeenCalledWith(product);
        expect(result).toEqual(product);
        done();
      },
      error: done,
    });
  });

  it('throws error when id already exists', (done) => {
    repository.verifyExistingId.mockReturnValue(of(true));

    useCase.execute(product).subscribe({
      next: () => done(new Error('Expected error')),
      error: (err) => {
        expect(err).toBeInstanceOf(Error);
        expect(err.message).toContain('already exists');
        done();
      },
    });
  });
});
