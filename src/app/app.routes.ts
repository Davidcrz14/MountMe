import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES)
    },
    {
        path: 'debts',
        loadChildren: () => import('./features/debts/debts.routes').then(m => m.DEBT_ROUTES)
    },
    { path: '**', redirectTo: '' }
];
