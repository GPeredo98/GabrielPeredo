import { Routes } from '@angular/router';
import { Shell } from './core/layout/shell/shell';

export const routes: Routes = [
	{
		path: '',
		component: Shell,
		children: [
			{
				path: '',
				loadComponent: () => import('./features/products/presentation/pages/products-page/products-page').then(m => m.ProductsPage)
			}
		]
	}
];
