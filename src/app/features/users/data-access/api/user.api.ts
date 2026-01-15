import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../../../core/api/api.service';
import { User } from '../../models/user.model';
import { Observable, delay, of } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class UserApi {
    private api = inject(ApiService);
    private resource = 'users';

    getAll(): Observable<User[]> {
        return of(MOCK_USERS).pipe(delay(1000));
    }

    getById(id: string): Observable<User> {
        const user = MOCK_USERS.find(u => u.id === id);
        return of(user!).pipe(delay(1000));
    }

    create(user: Partial<User>): Observable<User> {
        const newUser = { ...user, id: crypto.randomUUID() } as User;
        MOCK_USERS = [...MOCK_USERS, newUser];
        return of(newUser).pipe(delay(1000));
    }

    update(id: string, user: Partial<User>): Observable<User> {
        MOCK_USERS = MOCK_USERS.map(u => u.id === id ? { ...u, ...user } : u);
        const updatedUser = MOCK_USERS.find(u => u.id === id);
        return of(updatedUser!).pipe(delay(1000));
    }

    delete(id: string): Observable<void> {
        MOCK_USERS = MOCK_USERS.filter(u => u.id !== id);
        return of(void 0).pipe(delay(1000));
    }
}

let MOCK_USERS: User[] = [
    { id: '1', username: 'admin', email: 'admin@example.com', role: 'admin', active: true },
    { id: '2', username: 'user1', email: 'user1@example.com', role: 'user', active: true },
];
