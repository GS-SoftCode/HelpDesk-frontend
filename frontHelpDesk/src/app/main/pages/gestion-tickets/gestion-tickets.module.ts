import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from "@angular/router";
import { TicketsComponent } from './tickets/tickets.component';//no colocar en declarate


const appRoutes: Routes = [
  {
    path: 'tickets',
    loadChildren: () => import('./tickets/tickets.module').then(m => m.TicketsModule)
  },
  // {
  //   path: 'bce02',
  //   loadChildren: () => import('./bce02/bce02.module').then(m => m.Bce02Module)
  // },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/pages/miscellaneous/error' //Error 404 - Page not found
  }
]
@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(appRoutes)
  ]
})
export class GestionTicketsModule { }