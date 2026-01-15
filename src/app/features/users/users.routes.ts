import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { userFeature } from './data-access/store/user.feature';
import { UserEffects } from './data-access/store/user.effects';
import { UserApi } from './data-access/api/user.api';
import { UserListPage } from './pages/user-list/user-list.page';
import { UserDetailPage } from './pages/user-detail/user-detail.page';

export const USER_ROUTES: Routes = [
    {
        path: '',
        component: UserListPage,
        providers: [
            provideState(userFeature),
            provideEffects(UserEffects),
            UserApi
        ]
    },
    {
        path: ':id',
        component: UserDetailPage,
        providers: [
            provideState(userFeature),
            provideEffects(UserEffects),
            UserApi
        ]
    }
];
