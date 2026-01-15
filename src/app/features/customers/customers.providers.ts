import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { customerFeature } from './data-access/store/customer.feature';
import { CustomerEffects } from './data-access/store/customer.effects';
import { CustomerApi } from './data-access/api/customer.api';

export function provideCustomersFeature(): EnvironmentProviders {
    return makeEnvironmentProviders([
        provideState(customerFeature),
        provideEffects([CustomerEffects]),
        CustomerApi
    ]);
}
