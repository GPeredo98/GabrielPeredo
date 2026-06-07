import { Injectable } from "@angular/core";
import { ProductRepository } from "@features/products/domain/repositories/product.respository";
import { Observable } from "rxjs";

@Injectable({
	providedIn: 'root',
})
export class DeleteProductUseCase {
	constructor(private readonly _productRepository: ProductRepository) {}

	execute(id: string): Observable<void> {
		return this._productRepository.delete(id);
	}
}