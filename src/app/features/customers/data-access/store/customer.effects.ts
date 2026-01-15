import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CustomerApi } from '../api/customer.api';
import { CustomerActions } from './customer.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class CustomerEffects {
    private actions$ = inject(Actions);
    private api = inject(CustomerApi);

    loadCustomers$ = createEffect(() =>
        this.actions$.pipe(
            ofType(CustomerActions.enter, CustomerActions.loadCustomers),
            mergeMap(() =>
                this.api.getAll().pipe(
                    map(customers => CustomerActions.loadCustomersSuccess({ customers })),
                    catchError(error => of(CustomerActions.loadCustomersFailure({ error: error.message })))
                )
            )
        )
    );

    createCustomer$ = createEffect(() =>
        this.actions$.pipe(
            ofType(CustomerActions.createCustomer),
            mergeMap(({ customer }) =>
                this.api.create(customer).pipe(
                    map(newCustomer => CustomerActions.createCustomerSuccess({ customer: newCustomer })),
                    catchError(error => of(CustomerActions.createCustomerFailure({ error: error.message })))
                )
            )
        )
    );

    updateCustomer$ = createEffect(() =>
        this.actions$.pipe(
            ofType(CustomerActions.updateCustomer),
            mergeMap(({ id, customer }) =>
                this.api.update(id, customer).pipe(
                    map(updatedCustomer => CustomerActions.updateCustomerSuccess({ customer: updatedCustomer })),
                    catchError(error => of(CustomerActions.updateCustomerFailure({ error: error.message })))
                )
            )
        )
    );

    deleteCustomer$ = createEffect(() =>
        this.actions$.pipe(
            ofType(CustomerActions.deleteCustomer),
            mergeMap(({ id }) =>
                this.api.delete(id).pipe(
                    map(() => CustomerActions.deleteCustomerSuccess({ id })),
                    catchError(error => of(CustomerActions.deleteCustomerFailure({ error: error.message })))
                )
            )
        )
    );

    loadCustomer$ = createEffect(() =>
        this.actions$.pipe(
            ofType(CustomerActions.loadCustomer),
            mergeMap(({ id }) =>
                this.api.getById(id).pipe(
                    map(customer => CustomerActions.loadCustomerSuccess({ customer })),
                    catchError(error => of(CustomerActions.loadCustomerFailure({ error: error.message })))
                )
            )
        )
    );
}
