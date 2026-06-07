import { of } from 'rxjs';
import { DeleteProductUseCase } from './delete-product.use-case';

describe('DeleteProductUseCase', () => {
  it('delegates delete to repository', (done) => {
    const repository = {
      delete: jest.fn(() => of(undefined)),
    };

    const useCase = new DeleteProductUseCase(repository as any);

    useCase.execute('1').subscribe({
      next: () => {
        expect(repository.delete).toHaveBeenCalledWith('1');
        done();
      },
      error: done,
    });
  });
});
