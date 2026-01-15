import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Customer } from '../../models/customer.model';

export const CustomerActions = createActionGroup({
    source: 'Customer Page',
    events: {
        'Enter': emptyProps(),
        'Load Customers': emptyProps(),
        'Load Customers Success': props<{ customers: Customer[] }>(),
        'Load Customers Failure': props<{ error: string }>(),
        'Select Customer': props<{ id: string }>(),

        'Create Customer': props<{ customer: Partial<Customer> }>(),
        'Create Customer Success': props<{ customer: Customer }>(),
        'Create Customer Failure': props<{ error: string }>(),

        'Update Customer': props<{ id: string; customer: Partial<Customer> }>(),
        'Update Customer Success': props<{ customer: Customer }>(),
        'Update Customer Failure': props<{ error: string }>(),

        'Delete Customer': props<{ id: string }>(),
        'Delete Customer Success': props<{ id: string }>(),
        'Delete Customer Failure': props<{ error: string }>(),

        'Load Customer': props<{ id: string }>(),
        'Load Customer Success': props<{ customer: Customer }>(),
        'Load Customer Failure': props<{ error: string }>(),
    }
});
