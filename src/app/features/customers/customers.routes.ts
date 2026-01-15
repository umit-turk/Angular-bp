import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { CustomerListPage } from './pages/customer-list/customer-list.page';
import { CustomerDetailPage } from './pages/customer-detail/customer-detail.page';
import { customerFeature } from './data-access/store/customer.feature';
import { CustomerEffects } from './data-access/store/customer.effects';
import { CustomerApi } from './data-access/api/customer.api';

export const CUSTOMER_ROUTES: Routes = [
    {
        path: '',
        component: CustomerListPage,
        providers: [
            provideState(customerFeature),
            provideEffects(CustomerEffects),
            CustomerApi
        ]
    },
    {
        path: ':id',
        component: CustomerDetailPage,
        providers: [
            provideState(customerFeature),
            provideEffects(CustomerEffects),
            CustomerApi
        ]
    }
];
