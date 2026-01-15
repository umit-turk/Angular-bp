import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { SHARED_IMPORTS } from '../../../../shared/shared.imports';
import { TableComponent } from '../../../../shared/components/table/table.component';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { CustomerFormComponent } from '../../components/customer-form/customer-form.component';
import { CustomerActions } from '../../data-access/store/customer.actions';
import { selectCustomers, selectLoading } from '../../data-access/store/customer.feature';
import { Customer } from '../../models/customer.model';

@Component({
    selector: 'app-customer-list',
    standalone: true,
    imports: [CommonModule, SHARED_IMPORTS, TableComponent, LoaderComponent, ModalComponent, CustomerFormComponent],
    templateUrl: './customer-list.page.html',
    styleUrls: ['./customer-list.page.scss']
})
export class CustomerListPage implements OnInit {
    private store = inject(Store);
    private router = inject(Router);
    customers$ = this.store.select(selectCustomers);
    loading$ = this.store.select(selectLoading);

    columns = [
        { field: 'name', header: 'Name' },
        { field: 'email', header: 'Email' },
        { field: 'phone', header: 'Phone' }
    ];

    actions = ['View', 'Edit', 'Delete'];

    isModalOpen = false;
    selectedCustomer: Customer | null = null;
    modalTitle = 'Add Customer';

    ngOnInit() {
        this.store.dispatch(CustomerActions.loadCustomers());
    }

    openAddModal() {
        this.selectedCustomer = null;
        this.modalTitle = 'Add Customer';
        this.isModalOpen = true;
    }

    onAction(event: { action: string; row: any }) {
        if (event.action === 'View') {
            this.router.navigate(['/customers', event.row.id]);
        } else if (event.action === 'Edit') {
            this.selectedCustomer = { ...event.row };
            this.modalTitle = 'Edit Customer';
            this.isModalOpen = true;
        } else if (event.action === 'Delete') {
            if (confirm('Are you sure you want to delete this customer?')) {
                this.store.dispatch(CustomerActions.deleteCustomer({ id: event.row.id }));
            }
        }
    }

    onSave(customer: Partial<Customer>) {
        if (this.selectedCustomer) {
            this.store.dispatch(CustomerActions.updateCustomer({ id: this.selectedCustomer.id, customer }));
        } else {
            this.store.dispatch(CustomerActions.createCustomer({ customer }));
        }
        this.isModalOpen = false;
    }
}
