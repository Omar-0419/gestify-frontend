import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';
import { Home } from './features/home/home';
import { guestGuard } from './core/guards/auth.guard';
import { Login } from './features/auth/login/login';

export const routes: Routes = [
    {
        path: '',
        component: Shell,
        children: [
            {
                path: '',
                pathMatch: 'full',
                title: 'Home',
                component: Home
            },
            {
                path: 'login',
                title: 'Login',
                canActivate: [guestGuard],
                component: Login,
            }
        ]
    }
];
