import { Component, inject } from '@angular/core';
import { SHARED_IMPORTS } from '../../../shared/shared.imports';
import { AuthService } from '../../auth/auth.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [SHARED_IMPORTS],
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
    private auth = inject(AuthService);

    logout() {
        this.auth.logout();
    }
}
