import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		redirectTo: 'products',
		pathMatch: 'full'
	},
	{
		path: 'products',
		loadComponent: () => import('./features/products/presentation/pages/products-page/products-page').then(m => m.ProductsPage)
	}
];
