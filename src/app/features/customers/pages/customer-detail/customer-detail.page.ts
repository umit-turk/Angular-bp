import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { CustomerActions } from '../../data-access/store/customer.actions';
import { selectSelectedCustomer, selectLoading } from '../../data-access/store/customer.feature';
import { SHARED_IMPORTS } from '../../../../shared/shared.imports';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component';

@Component({
    selector: 'app-customer-detail',
    standalone: true,
    imports: [CommonModule, RouterLink, LoaderComponent, SHARED_IMPORTS],
    templateUrl: './customer-detail.page.html',
    styleUrls: ['./customer-detail.page.scss']
})
export class CustomerDetailPage implements OnInit {
    private store = inject(Store);
    private route = inject(ActivatedRoute);

    customer$ = this.store.select(selectSelectedCustomer);
    loading$ = this.store.select(selectLoading);

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.store.dispatch(CustomerActions.loadCustomer({ id }));
        }
    }
}
