import { Injectable } from "@angular/core";
import { ProductRepository } from "../../domain/repositories/product.respository";
import { switchMap } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CreateProductUseCase {
  constructor(private _productRepository: ProductRepository) {}

  execute(product: any) {
	return this._productRepository.verifyExistingId(product.id).pipe(
		switchMap(exists => {
			if (exists) {
				throw new Error('Product with this ID already exists');
			}
			return this._productRepository.create(product);
		})
	);
  }
}