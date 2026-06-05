import { HttpClient } from "@angular/common/http";
import { ProductRepository } from "../../domain/repositories/product.respository";
import { inject } from "@angular/core";
import { Product } from "../../domain/entities/product.entity";

export class ProductApiRepository extends ProductRepository {

	private readonly _httpClient = inject(HttpClient);

	constructor() {
		super();
	}

	override getAll() {
		return this._httpClient.get<{ data: Product[] }>('/bp/products');
	}
}