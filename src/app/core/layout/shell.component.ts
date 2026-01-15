import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { NavbarComponent } from './navbar.component';
import { SidebarComponent } from './sidebar/sidebar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [SHARED_IMPORTS, NavbarComponent, SidebarComponent],
  template: `
    <div class="app-container">
      <app-sidebar class="sidebar"></app-sidebar>
      <div class="main-content">
        <app-navbar></app-navbar>
        <main>
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .app-container { display: flex; height: 100vh; }
    .main-content { flex: 1; display: flex; flex-direction: column; }
    main { padding: 1rem; flex: 1; overflow: auto; }
  `]
})
export class ShellComponent { }
