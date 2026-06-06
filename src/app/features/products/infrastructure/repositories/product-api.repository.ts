import { HttpClient } from "@angular/common/http";
import { ProductRepository } from "../../domain/repositories/product.respository";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { GetProductsResponseDto } from "../dtos/get-products-response.dto";
import { Product } from "../../domain/entities/product.entity";
import { ProductMapper } from "../mappers/product.mapper";

@Injectable()
export class ProductApiRepository extends ProductRepository {

	private readonly _httpClient = inject(HttpClient);

	constructor() {
		super();
	}

	override getAll(): Observable<Product[]> {
		return this._httpClient.get<GetProductsResponseDto>('/bp/products')
		.pipe(
			map(response => response.data.map(ProductMapper.toEntity))
		)
	}
}