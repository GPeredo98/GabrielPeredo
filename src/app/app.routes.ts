import { Routes } from '@angular/router';
import { Shell } from './core/layout/shell/shell';

export const routes: Routes = [
	{
		path: '',
		component: Shell,
		children: [
			{
				path: '',
				redirectTo: 'products',
				pathMatch: 'full'
			},
			{
				path: 'products',
				loadComponent: () => import('./features/products/presentation/pages/products-table-page/products-table-page').then(m => m.ProductsTablePage)
			},
			{
				path: 'products/add',
				loadComponent: () => import('./features/products/presentation/pages/products-form-page/products-form-page').then(m => m.ProductsFormPage)
			},
			{
				path: 'products/edit/:id',
				loadComponent: () => import('./features/products/presentation/pages/products-form-page/products-form-page').then(m => m.ProductsFormPage)
			}
		]
	}
];
