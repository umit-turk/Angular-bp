import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-table',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './table.component.html',
    styleUrls: ['./table.component.scss']
})
export class TableComponent {
    @Input() data: any[] = [];
    @Input() columns: { field: string; header: string }[] = [];
    @Input() actions: string[] = []; // e.g. ['Edit', 'Delete']
    @Output() actionClick = new EventEmitter<{ action: string; row: any }>();

    onAction(action: string, row: any) {
        this.actionClick.emit({ action, row });
    }
}
