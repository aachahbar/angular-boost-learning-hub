import { Routes } from '@angular/router';
import { LearnComponent } from './features/learn/learn';
import { TestComponent } from './features/test/test';
import { NotFoundComponent } from './features/not-found/not-found';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/learn',
        pathMatch: 'full'
    },
    {
        path: 'learn',
        component: LearnComponent
    },
    {
        path: 'test',
        component: TestComponent
    },
    {
        path: '**',
        component: NotFoundComponent
    }
];
