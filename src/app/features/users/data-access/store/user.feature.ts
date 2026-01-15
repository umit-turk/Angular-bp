import { createFeature, createReducer, on } from '@ngrx/store';
import { User } from '../../models/user.model';
import { UserActions } from './user.actions';

export interface UserState {
    users: User[];
    selectedUser: User | null;
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    users: [],
    selectedUser: null,
    loading: false,
    error: null
};

export const userFeature = createFeature({
    name: 'users',
    reducer: createReducer(
        initialState,
        on(UserActions.loadUsers, (state) => ({ ...state, loading: true })),
        on(UserActions.loadUsersSuccess, (state, { users }) => ({ ...state, loading: false, users })),
        on(UserActions.loadUsersFailure, (state, { error }) => ({ ...state, loading: false, error })),
        on(UserActions.selectUser, (state, { id }) => ({
            ...state,
            selectedUser: state.users.find(u => u.id === id) || null
        })),

        on(UserActions.createUser, (state) => ({ ...state, loading: true })),
        on(UserActions.createUserSuccess, (state, { user }) => ({ ...state, loading: false, users: [...state.users, user] })),
        on(UserActions.createUserFailure, (state, { error }) => ({ ...state, loading: false, error })),

        on(UserActions.updateUser, (state) => ({ ...state, loading: true })),
        on(UserActions.updateUserSuccess, (state, { user }) => ({
            ...state,
            loading: false,
            users: state.users.map(u => u.id === user.id ? user : u)
        })),
        on(UserActions.updateUserFailure, (state, { error }) => ({ ...state, loading: false, error })),

        on(UserActions.deleteUser, (state) => ({ ...state, loading: true })),
        on(UserActions.deleteUserSuccess, (state, { id }) => ({
            ...state,
            loading: false,
            users: state.users.filter(u => u.id !== id)
        })),
        on(UserActions.deleteUserFailure, (state, { error }) => ({ ...state, loading: false, error })),

        on(UserActions.loadUser, (state) => ({ ...state, loading: true, selectedUser: null })),
        on(UserActions.loadUserSuccess, (state, { user }) => ({ ...state, loading: false, selectedUser: user })),
        on(UserActions.loadUserFailure, (state, { error }) => ({ ...state, loading: false, error }))
    )
});

export const {
    name,
    reducer,
    selectUsersState,
    selectUsers,
    selectLoading,
    selectError,
    selectSelectedUser
} = userFeature;
