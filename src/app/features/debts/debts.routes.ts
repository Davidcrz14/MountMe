import { Routes } from '@angular/router';
import { DebtFormComponent } from './debt-form/debt-form.component';
import { DebtListComponent } from './debt-list/debt-list.component';

export const DEBT_ROUTES: Routes = [
    { path: '', component: DebtListComponent },
    { path: 'add', component: DebtFormComponent },
    { path: 'edit/:id', component: DebtFormComponent }
];
