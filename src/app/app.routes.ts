import { Routes } from '@angular/router';
import { MainLayout } from './core/layouts/main-layout/main-layout';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },{
                path: 'dashboard',
                loadComponent: () => 
                    import('./features/dashboard/dashboard')
                .then(m => m.Dashboard)
            },{
                path: 'urls',
                loadComponent: () => 
                    import('./features/urls/url-list/url-list')
                .then(m => m.UrlList)
            },{
                path: 'analytics',
                loadComponent: () => 
                    import("./features/analytics/analytics")
                .then(m => m.Analytics)
            }
        ]
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
