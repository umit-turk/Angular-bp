import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { UserActions } from '../../data-access/store/user.actions';
import { selectSelectedUser, selectLoading } from '../../data-access/store/user.feature';
import { SHARED_IMPORTS } from '../../../../shared/shared.imports';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component';

@Component({
    selector: 'app-user-detail',
    standalone: true,
    imports: [CommonModule, RouterLink, LoaderComponent, SHARED_IMPORTS],
    templateUrl: './user-detail.page.html',
    styleUrls: ['./user-detail.page.scss']
})
export class UserDetailPage implements OnInit {
    private store = inject(Store);
    private route = inject(ActivatedRoute);

    user$ = this.store.select(selectSelectedUser);
    loading$ = this.store.select(selectLoading);

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.store.dispatch(UserActions.loadUser({ id }));
        }
    }
}
