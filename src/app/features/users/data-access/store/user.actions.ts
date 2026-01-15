import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { User } from '../../models/user.model';

export const UserActions = createActionGroup({
    source: 'User Page',
    events: {
        'Enter': emptyProps(),
        'Load Users': emptyProps(),
        'Load Users Success': props<{ users: User[] }>(),
        'Load Users Failure': props<{ error: string }>(),
        'Select User': props<{ id: string }>(),

        'Create User': props<{ user: Partial<User> }>(),
        'Create User Success': props<{ user: User }>(),
        'Create User Failure': props<{ error: string }>(),

        'Update User': props<{ id: string; user: Partial<User> }>(),
        'Update User Success': props<{ user: User }>(),
        'Update User Failure': props<{ error: string }>(),

        'Delete User': props<{ id: string }>(),
        'Delete User Success': props<{ id: string }>(),
        'Delete User Failure': props<{ error: string }>(),

        'Load User': props<{ id: string }>(),
        'Load User Success': props<{ user: User }>(),
        'Load User Failure': props<{ error: string }>(),
    }
});
