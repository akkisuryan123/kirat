import { Routes } from '@angular/router';
import { Navigation } from './navigation/navigation';
import { Services } from './services/services';
import { Home } from './home/home';
export const routes: Routes = [
    {
        path: '',
        component: Home

    },
    {
    path: 'Navigation',
    component: Navigation
},
{
    path: 'services',
    component: Services
}

];