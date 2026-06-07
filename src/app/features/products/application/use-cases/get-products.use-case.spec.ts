import { of } from 'rxjs';
import { GetProductsUseCase } from './get-products.use-case';

describe('GetProductsUseCase', () => {
  it('delegates getAll to repository', (done) => {
    const repository = {
      getAll: jest.fn(() => of([{ id: '1' }])),
    };

    const useCase = new GetProductsUseCase(repository as any);

    useCase.execute().subscribe({
      next: (result) => {
        expect(repository.getAll).toHaveBeenCalled();
        expect(result).toEqual([{ id: '1' }]);
        done();
      },
      error: done,
    });
  });
});
