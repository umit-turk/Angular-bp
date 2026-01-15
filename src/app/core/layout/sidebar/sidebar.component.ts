import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../../shared/shared.imports';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [SHARED_IMPORTS],
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent { }
