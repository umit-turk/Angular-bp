import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';

@Injectable()
export class AppEffects {
    // Define global effects here
    constructor(private actions$: Actions) { }
}
