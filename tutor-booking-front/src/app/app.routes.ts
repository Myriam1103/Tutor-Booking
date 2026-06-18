import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Bookings } from './pages/bookings/bookings';
import { TutorDashboard } from './pages/tutor-dashboard/tutor-dashboard';
import { Welcome } from './pages/welcome/welcome';

export const routes: Routes = [
  { path: '', component: Welcome },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
  { path: 'bookings', component: Bookings },
  { path: 'tutor-dashboard', component: TutorDashboard },
];