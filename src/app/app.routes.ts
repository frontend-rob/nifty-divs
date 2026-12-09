import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Components } from './pages/components/components';
import { Studies } from './pages/studies/studies';

export const routes: Routes = [
    {
        path: '',
        title: 'Nifty Divs',
        component: Home,
    },
    {
        path: 'get-started',
        title: 'Components',
        component: Components,
    },
    {
        path: 'studies',
        title: 'Studies',
        component: Studies,
    }
];
