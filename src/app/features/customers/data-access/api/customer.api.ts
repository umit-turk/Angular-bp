import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../../../core/api/api.service';
import { Customer } from '../../models/customer.model';
import { Observable, delay, of } from 'rxjs';

@Injectable()
export class CustomerApi {
    private api = inject(ApiService);
    private resource = 'customers';

    getAll(): Observable<Customer[]> {
        // return this.api.get<Customer[]>(this.resource);
        return of(MOCK_CUSTOMERS).pipe(delay(1000));
    }

    getById(id: string): Observable<Customer> {
        // return this.api.get<Customer>(`${this.resource}/${id}`);
        const customer = MOCK_CUSTOMERS.find(c => c.id === id);
        return of(customer!).pipe(delay(1000));
    }

    create(customer: Partial<Customer>): Observable<Customer> {
        // return this.api.post<Customer>(this.resource, customer);
        const newCustomer = { ...customer, id: crypto.randomUUID() } as Customer;
        MOCK_CUSTOMERS = [...MOCK_CUSTOMERS, newCustomer];
        return of(newCustomer).pipe(delay(1000));
    }

    update(id: string, customer: Partial<Customer>): Observable<Customer> {
        // return this.api.put<Customer>(`${this.resource}/${id}`, customer);
        MOCK_CUSTOMERS = MOCK_CUSTOMERS.map(c => c.id === id ? { ...c, ...customer } : c);
        const updatedCustomer = MOCK_CUSTOMERS.find(c => c.id === id);
        return of(updatedCustomer!).pipe(delay(1000));
    }

    delete(id: string): Observable<void> {
        // return this.api.delete<void>(`${this.resource}/${id}`);
        MOCK_CUSTOMERS = MOCK_CUSTOMERS.filter(c => c.id !== id);
        return of(void 0).pipe(delay(1000));
    }
}

let MOCK_CUSTOMERS: Customer[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', active: true },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '098-765-4321', active: false },
];
