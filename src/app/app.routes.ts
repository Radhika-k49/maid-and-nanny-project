import { Routes } from '@angular/router';
import { MainContentComponent } from './main-content/main-content.component';
import { MaidServiceComponent } from './maid-service/maid-service.component';
import { JoinusComponent } from './joinus/joinus.component';
import { NannyServiceComponent } from './nanny-service/nanny-service.component';
import { GetTouchComponent } from './get-touch/get-touch.component';

export const routes: Routes = 
[
    {
        path:'',
        component: MainContentComponent,
    },
    {
        path:'maid-service',
        component: MaidServiceComponent,
    },
    {
        path:'maid-service/joinus',
        component:JoinusComponent,
    },
    {
        path:'nanny-service',
        component: NannyServiceComponent,
    },
    {
        path:'nanny-service/joinus',
        component: JoinusComponent,
    },
    {
        path:'get-touch',
        component: GetTouchComponent,
    }

];
