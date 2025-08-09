import { Routes } from '@angular/router';
import { HomeComponent } from './page/home/home.component';
import { AboutComponent } from './page/about/about.component';
import { ContactComponent } from './page/contact/contact.component';
import { CustomerComponent } from './page/customer/customer.component';
import { MembershipComponent } from './page/membership/membership.component';

export const routes: Routes = [
    {
        path:"",
        component:HomeComponent
    },{
        path:"home",
        component:HomeComponent
    },
    {
        path:"aboth-us",
        component:AboutComponent
    },
    {
        path:"contact-us",
        component:ContactComponent
    },
    {
        path:"customer",
        component:CustomerComponent
    },
    {
        path:"membership",
        component:MembershipComponent
    }
];
