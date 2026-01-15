import { createFeature, createReducer, on } from '@ngrx/store';
import { Customer } from '../../models/customer.model';
import { CustomerActions } from './customer.actions';

export interface CustomerState {
    customers: Customer[];
    selectedCustomer: Customer | null;
    loading: boolean;
    error: string | null;
}

const initialState: CustomerState = {
    customers: [],
    selectedCustomer: null,
    loading: false,
    error: null
};

export const customerFeature = createFeature({
    name: 'customers',
    reducer: createReducer(
        initialState,
        on(CustomerActions.loadCustomers, (state) => ({ ...state, loading: true })),
        on(CustomerActions.loadCustomersSuccess, (state, { customers }) => ({ ...state, loading: false, customers })),
        on(CustomerActions.loadCustomersFailure, (state, { error }) => ({ ...state, loading: false, error })),
        on(CustomerActions.selectCustomer, (state, { id }) => ({
            ...state,
            selectedCustomer: state.customers.find(c => c.id === id) || null
        })),

        on(CustomerActions.createCustomer, (state) => ({ ...state, loading: true })),
        on(CustomerActions.createCustomerSuccess, (state, { customer }) => ({ ...state, loading: false, customers: [...state.customers, customer] })),
        on(CustomerActions.createCustomerFailure, (state, { error }) => ({ ...state, loading: false, error })),

        on(CustomerActions.updateCustomer, (state) => ({ ...state, loading: true })),
        on(CustomerActions.updateCustomerSuccess, (state, { customer }) => ({
            ...state,
            loading: false,
            customers: state.customers.map(c => c.id === customer.id ? customer : c)
        })),
        on(CustomerActions.updateCustomerFailure, (state, { error }) => ({ ...state, loading: false, error })),

        on(CustomerActions.deleteCustomer, (state) => ({ ...state, loading: true })),
        on(CustomerActions.deleteCustomerSuccess, (state, { id }) => ({
            ...state,
            loading: false,
            customers: state.customers.filter(c => c.id !== id)
        })),
        on(CustomerActions.deleteCustomerFailure, (state, { error }) => ({ ...state, loading: false, error })),

        on(CustomerActions.loadCustomer, (state) => ({ ...state, loading: true, selectedCustomer: null })),
        on(CustomerActions.loadCustomerSuccess, (state, { customer }) => ({ ...state, loading: false, selectedCustomer: customer })),
        on(CustomerActions.loadCustomerFailure, (state, { error }) => ({ ...state, loading: false, error }))
    )
});

export const {
    name,
    reducer,
    selectCustomersState,
    selectCustomers,
    selectLoading,
    selectError,
    selectSelectedCustomer
} = customerFeature;
