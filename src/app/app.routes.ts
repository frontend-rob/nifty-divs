import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Components } from './pages/components/components';
import { Introduction } from './pages/components/introduction/introduction';
import { Favorites } from './pages/components/favorites/favorites';
import { Studies } from './pages/studies/studies';

export const routes: Routes = [
    {
        path: '',
        title: 'Nifty Divs',
        component: Home,
    },
    {
        path: '',
        component: Components,
        children: [
            {
                path: 'get-started',
                component: Introduction,
                title: 'Introduction'
            },
            {
                path: 'favorites',
                component: Favorites,
                title: 'Favorites'
            }
        ]
    },
    {
        path: 'studies',
        title: 'Studies',
        component: Studies,
    }
];
