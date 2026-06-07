import { Injectable } from '@angular/core';
import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.respository';
import { Observable } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class UpdateProductUseCase {
	constructor(private readonly _productRepository: ProductRepository) {}

	execute(id: string, product: Product): Observable<Product> {
		return this._productRepository.update(id, product);
	}
}
