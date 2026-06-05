import { Injectable, signal } from "@angular/core";
import { Product } from "../../domain/entities/product.entity";
import { GetProductsUseCase } from "../use-cases/get-products.use-case";

@Injectable({
  providedIn: 'root'
})
export class ProductsFacade {

	readonly products = signal<Product[]>([]);
	readonly loading = signal<boolean>(false);

	constructor(
		private readonly _getProductsUseCase: GetProductsUseCase
	) { }

	public loadProducts() {
		this.loading.set(true);
		this._getProductsUseCase.execute().subscribe({
			next: (response) => {
				this.products.set(response.data);
				this.loading.set(false);
			},
			error: (error) => {
				console.error('Error loading products:', error);
				this.loading.set(false);
			}
		});
	}

}