import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { User } from '../../models/user.model';

@Component({
    selector: 'app-user-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './user-form.component.html',
    styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnChanges {
    @Input() user: User | null = null;
    @Output() save = new EventEmitter<Partial<User>>();

    private fb = inject(FormBuilder);

    form = this.fb.group({
        username: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        role: ['user', Validators.required],
        active: [true]
    });

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['user'] && this.user) {
            this.form.patchValue(this.user);
        } else if (changes['user'] && !this.user) {
            this.form.reset({ role: 'user', active: true });
        }
    }

    onSubmit() {
        if (this.form.valid) {
            this.save.emit(this.form.value as Partial<User>);
        }
    }
}
