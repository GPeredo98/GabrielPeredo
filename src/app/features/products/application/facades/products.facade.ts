import { Injectable, signal } from "@angular/core";
import { Product } from "../../domain/entities/product.entity";
import { GetProductsUseCase } from "../use-cases/get-products.use-case";
import { CreateProductUseCase } from "../use-cases/create-product.use-case";

@Injectable({
  providedIn: 'root'
})
export class ProductsFacade {

	readonly products = signal<Product[]>([]);
	readonly isLoading = signal<boolean>(false);
	readonly isSaving = signal<boolean>(false);

	constructor(
		private readonly _getProductsUseCase: GetProductsUseCase,
		private readonly _createProductUseCase: CreateProductUseCase
	) { }

	public loadProducts() {
		this.isLoading.set(true);
		this._getProductsUseCase.execute().subscribe({
			next: (products) => {
				this.products.set(products);
				this.isLoading.set(false);
			},
			error: (error) => {
				console.error('Error loading products:', error);
				this.isLoading.set(false);
			}
		});
	}

	public createProduct(product: Product) {
		this.isSaving.set(true);
		this._createProductUseCase.execute(product).subscribe({
			next: (createdProduct) => {
				this.products.update(products => [...products, createdProduct]);
				this.isSaving.set(false);
			},
			error: (error) => {
				console.error('Error creating product:', error);
				this.isSaving.set(false);
			}
		});
	}

}