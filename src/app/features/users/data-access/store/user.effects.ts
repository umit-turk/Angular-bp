import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserApi } from '../api/user.api';
import { UserActions } from './user.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class UserEffects {
    private actions$ = inject(Actions);
    private api = inject(UserApi);

    loadUsers$ = createEffect(() =>
        this.actions$.pipe(
            ofType(UserActions.enter, UserActions.loadUsers),
            mergeMap(() =>
                this.api.getAll().pipe(
                    map(users => UserActions.loadUsersSuccess({ users })),
                    catchError(error => of(UserActions.loadUsersFailure({ error: error.message })))
                )
            )
        )
    );

    createUser$ = createEffect(() =>
        this.actions$.pipe(
            ofType(UserActions.createUser),
            mergeMap(({ user }) =>
                this.api.create(user).pipe(
                    map(newUser => UserActions.createUserSuccess({ user: newUser })),
                    catchError(error => of(UserActions.createUserFailure({ error: error.message })))
                )
            )
        )
    );

    updateUser$ = createEffect(() =>
        this.actions$.pipe(
            ofType(UserActions.updateUser),
            mergeMap(({ id, user }) =>
                this.api.update(id, user).pipe(
                    map(updatedUser => UserActions.updateUserSuccess({ user: updatedUser })),
                    catchError(error => of(UserActions.updateUserFailure({ error: error.message })))
                )
            )
        )
    );

    deleteUser$ = createEffect(() =>
        this.actions$.pipe(
            ofType(UserActions.deleteUser),
            mergeMap(({ id }) =>
                this.api.delete(id).pipe(
                    map(() => UserActions.deleteUserSuccess({ id })),
                    catchError(error => of(UserActions.deleteUserFailure({ error: error.message })))
                )
            )
        )
    );

    loadUser$ = createEffect(() =>
        this.actions$.pipe(
            ofType(UserActions.loadUser),
            mergeMap(({ id }) =>
                this.api.getById(id).pipe(
                    map(user => UserActions.loadUserSuccess({ user })),
                    catchError(error => of(UserActions.loadUserFailure({ error: error.message })))
                )
            )
        )
    );
}
