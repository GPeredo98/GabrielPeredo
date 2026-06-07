import { Injectable, signal } from "@angular/core";
import { Product } from "../../domain/entities/product.entity";
import { GetProductsUseCase } from "../use-cases/get-products.use-case";
import { CreateProductUseCase } from "../use-cases/create-product.use-case";
import { Observable, tap } from "rxjs";
import { UpdateProductUseCase } from "../use-cases/update-product.use-case";
import { DeleteProductUseCase } from "../use-cases/delete-product.use-case";

@Injectable({
	providedIn: 'root'
})
export class ProductsFacade {

	readonly products = signal<Product[]>([]);
	readonly isLoading = signal<boolean>(false);
	readonly isSaving = signal<boolean>(false);

	constructor(
		private readonly _getProductsUseCase: GetProductsUseCase,
		private readonly _createProductUseCase: CreateProductUseCase,
		private readonly _updateProductUseCase: UpdateProductUseCase,
		private readonly _deleteProductUseCase: DeleteProductUseCase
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

	public getProduct(id: string): Product | undefined {
		return this.products().find(product => product.id === id);
	}

	public createProduct(product: Product): Observable<Product> {
		this.isSaving.set(true);
		return this._createProductUseCase.execute(product).pipe(
			tap({
				next: (createdProduct) => {
					this.products.update(products => [...products, createdProduct]);
					this.isSaving.set(false);
				},
				error: (error) => {
					console.error('Error creating product:', error);
					this.isSaving.set(false);
				}
			})
		);
	}

	public updateProduct(id: string, product: Product): Observable<Product> {
		this.isSaving.set(true);
		return this._updateProductUseCase.execute(id, product).pipe(
			tap({
				next: (updatedProduct) => {
					this.products.update(products =>
						products.map(currentProduct => currentProduct.id === id ? updatedProduct : currentProduct)
					);
					this.isSaving.set(false);
				},
				error: (error) => {
					console.error('Error updating product:', error);
					this.isSaving.set(false);
				}
			})
		);
	}

	public deleteProduct(id: string): Observable<void> {
		return this._deleteProductUseCase.execute(id).pipe(
			tap({
				next: () => {
					this.products.update(products => products.filter(product => product.id !== id));
				},
				error: (error) => {
					console.error('Error deleting product:', error);
				}
			})
		);
	}

}