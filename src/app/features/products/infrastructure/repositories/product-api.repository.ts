import { HttpClient } from "@angular/common/http";
import { ProductRepository } from "../../domain/repositories/product.respository";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { GetProductsResponseDto } from "../dtos/get-products-response.dto";
import { Product } from "../../domain/entities/product.entity";
import { ProductMapper } from "../mappers/product.mapper";
import { ProductDto } from "../dtos/product.dto";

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

	override create(product: Product): Observable<Product> {
		const payload = ProductMapper.toDto(product);
		return this._httpClient.post<ProductDto>('/bp/products', payload)
		.pipe(
			map(product => ProductMapper.toEntity(product))
		);
	}

	override verifyExistingId(id: string): Observable<boolean> {
		return this._httpClient.get<boolean>(`/bp/products/verification/${id}`);
	}

	override update(id: string, product: Product): Observable<Product> {
		const payload = ProductMapper.toDto(product);
		return this._httpClient.put<ProductDto>(`/bp/products/${id}`, payload)
		.pipe(
			map(updatedProduct => ProductMapper.toEntity(updatedProduct))
		);
	}

	override delete(id: string): Observable<void> {
		return this._httpClient.delete<void>(`/bp/products/${id}`);
	}
}