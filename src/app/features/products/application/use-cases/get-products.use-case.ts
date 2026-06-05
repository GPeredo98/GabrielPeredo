import { Injectable } from "@angular/core";
import { ProductRepository } from "../../domain/repositories/product.respository";

@Injectable({
  providedIn: 'root'
})
export class GetProductsUseCase {
  constructor(private _productRepository: ProductRepository) {}

  execute() {
	return this._productRepository.getAll();
  }
}