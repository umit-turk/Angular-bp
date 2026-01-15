import { EnvironmentProviders, makeEnvironmentProviders, isDevMode } from '@angular/core';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideRouterStore, routerReducer } from '@ngrx/router-store';
import { AppEffects } from './app.effects';

export function provideAppStore(): EnvironmentProviders {
    return makeEnvironmentProviders([
        provideStore(
            { router: routerReducer },
            {
                metaReducers: [],
                runtimeChecks: {
                    strictStateImmutability: true,
                    strictActionImmutability: true
                }
            }
        ),
        provideEffects([AppEffects]),
        provideRouterStore(),
        provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
    ]);
}
