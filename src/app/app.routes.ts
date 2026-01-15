import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { LoginPage } from './core/auth/login/login.page';
import { ShellComponent } from './core/layout/shell/shell.component';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginPage
    },
    {
        path: '',
        component: ShellComponent,
        canActivate: [authGuard],
        children: [
            {
                path: '',
                redirectTo: 'customers',
                pathMatch: 'full'
            },
            {
                path: 'customers',
                loadChildren: () => import('./features/customers/customers.routes').then(m => m.CUSTOMER_ROUTES),
            },
            {
                path: 'orders',
                loadComponent: () => import('./shared/components/loader/loader.component').then(m => m.LoaderComponent) // Placeholder
            },
            {
                path: 'invoices',
                loadComponent: () => import('./shared/components/loader/loader.component').then(m => m.LoaderComponent) // Placeholder
            },
            {
                path: 'users',
                loadChildren: () => import('./features/users/users.routes').then(m => m.USER_ROUTES)
            }
        ]
    }
];
