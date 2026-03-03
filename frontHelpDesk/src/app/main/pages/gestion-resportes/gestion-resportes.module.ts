import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from "@angular/router";


const appRoutes: Routes = [
  {
    path: 'inversiones',
    loadChildren: () => import('./inversiones/ineversiones.module').then(m => m.InversionesModule)
  },
  {
    path: 'bienes-recibidos',
    loadChildren: () => import('./bienes-recibidos/ineversiones.module').then(m => m.BienesRecibidosModule)
  },
  {
    path: 'brechas-liquidez',
    loadChildren: () => import('./brechas-liquidez/brechas-liquidez.module').then(m => m.BrechasLiquidezModule)
  },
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
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(appRoutes)
  ]
})
export class GestionReportesModule { }