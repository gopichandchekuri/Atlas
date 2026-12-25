import { Routes } from '@angular/router';
import { CategoryList } from './features/categories/pages/category-list/category-list';

export const routes: Routes = [
    { path: '', redirectTo: 'categories', pathMatch: 'full' },
    {
        path: 'categories',
        loadComponent: () =>
            import('./features/categories/pages/category-list/category-list')
                .then((module) => module.CategoryList),
    },

    {
        path: 'products',
        loadComponent: () =>
            import('./features/products/pages/product-list/product-list')
                .then((module) => module.ProductList),
    },

    {
        path: 'categories/new',
        loadComponent: () =>
            import('./features/categories/pages/category-form/category-form')
                .then((module) => module.CategoryForm),
    },

    {
        path: 'products/new',
        loadComponent: () =>
            import('./features/products/pages/product-form/product-form')
                .then((module) => module.ProductForm),
    },
    {
        path: 'products/:id/edit',
        loadComponent: () =>
            import('./features/products/pages/product-form/product-form')
                .then((module) => module.ProductForm),
    },
    { path: '**', redirectTo: 'categories' },



];
