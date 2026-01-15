import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { SHARED_IMPORTS } from '../../../../shared/shared.imports';
import { TableComponent } from '../../../../shared/components/table/table.component';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { UserFormComponent } from '../../components/user-form/user-form.component';
import { UserActions } from '../../data-access/store/user.actions';
import { selectUsers, selectLoading } from '../../data-access/store/user.feature';
import { User } from '../../models/user.model';

@Component({
    selector: 'app-user-list',
    standalone: true,
    imports: [CommonModule, SHARED_IMPORTS, TableComponent, LoaderComponent, ModalComponent, UserFormComponent],
    templateUrl: './user-list.page.html',
    styleUrls: ['./user-list.page.scss']
})
export class UserListPage implements OnInit {
    private store = inject(Store);
    private router = inject(Router);
    users$ = this.store.select(selectUsers);
    loading$ = this.store.select(selectLoading);

    columns = [
        { field: 'username', header: 'Username' },
        { field: 'email', header: 'Email' },
        { field: 'role', header: 'Role' },
        { field: 'active', header: 'Active' }
    ];

    actions = ['View', 'Edit', 'Delete']; // Modified actions array

    isModalOpen = false;
    selectedUser: User | null = null;
    modalTitle = 'Add User';

    ngOnInit() {
        this.store.dispatch(UserActions.loadUsers());
    }

    openAddModal() {
        this.selectedUser = null;
        this.modalTitle = 'Add User';
        this.isModalOpen = true;
    }

    onAction(event: { action: string; row: any }) {
        if (event.action === 'View') { // Added View action logic
            this.router.navigate(['/users', event.row.id]);
        } else if (event.action === 'Edit') {
            this.selectedUser = { ...event.row };
            this.modalTitle = 'Edit User';
            this.isModalOpen = true;
        } else if (event.action === 'Delete') {
            if (confirm('Are you sure you want to delete this user?')) {
                this.store.dispatch(UserActions.deleteUser({ id: event.row.id }));
            }
        }
    }

    onSave(user: Partial<User>) {
        if (this.selectedUser) {
            this.store.dispatch(UserActions.updateUser({ id: this.selectedUser.id, user }));
        } else {
            this.store.dispatch(UserActions.createUser({ user }));
        }
        this.isModalOpen = false;
    }
}
