import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { LayoutComponent } from './layout/layout.component';
import { AuthGuard } from './guards/auth.guard';
import { DashboardComponent } from './dashboard.component';
import { TicketsListComponent } from './tickets-list/tickets-list.component';
import { TicketFormComponent } from './ticket-form/ticket-form.component';
import { UsuariosComponent } from './usuarios.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: LayoutComponent, canActivate: [AuthGuard], children: [
    { path: 'dashboard', component: DashboardComponent },
    { path: 'tickets', component: TicketsListComponent },
    { path: 'tickets/nuevo', component: TicketFormComponent },
    { path: 'tickets/:id', component: TicketFormComponent },
    { path: 'usuarios', component: UsuariosComponent },
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
  ]},
  { path: '**', redirectTo: '' }
];