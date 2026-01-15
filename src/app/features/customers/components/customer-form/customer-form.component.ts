import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Customer } from '../../models/customer.model';
import { SHARED_IMPORTS } from '../../../../shared/shared.imports';

@Component({
    selector: 'app-customer-form',
    standalone: true,
    imports: [SHARED_IMPORTS],
    templateUrl: './customer-form.component.html',
    styleUrls: ['./customer-form.component.scss']
})
export class CustomerFormComponent {
    @Input() set customer(val: Customer | null) {
        if (val) this.form.patchValue(val);
    }
    @Output() save = new EventEmitter<Partial<Customer>>();

    private fb = inject(FormBuilder);

    form = this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]]
    });

    constructor() { }

    submit() {
        if (this.form.valid) {
            this.save.emit(this.form.value as Partial<Customer>);
        }
    }
}
