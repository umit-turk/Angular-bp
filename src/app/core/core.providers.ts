import { EnvironmentProviders, makeEnvironmentProviders, Provider } from '@angular/core';
import { provideAuth } from './auth/auth.providers';
import { provideApi } from './api/api.providers';

export function provideCore(): EnvironmentProviders {
    return makeEnvironmentProviders([
        provideAuth(),
        provideApi()
    ]);
}
