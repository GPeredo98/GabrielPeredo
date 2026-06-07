import { of } from 'rxjs';
import { UpdateProductUseCase } from './update-product.use-case';

describe('UpdateProductUseCase', () => {
  it('delegates update to repository', (done) => {
    const repository = {
      update: jest.fn(() => of({ id: '1', name: 'Updated' })),
    };

    const useCase = new UpdateProductUseCase(repository as any);

    useCase.execute('1', { id: '1', name: 'Updated' } as any).subscribe({
      next: (result) => {
        expect(repository.update).toHaveBeenCalledWith('1', { id: '1', name: 'Updated' });
        expect(result).toEqual({ id: '1', name: 'Updated' });
        done();
      },
      error: done,
    });
  });
});
