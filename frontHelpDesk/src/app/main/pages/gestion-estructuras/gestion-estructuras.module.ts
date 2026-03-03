import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from "@angular/router";


const appRoutes: Routes = [
  {
    path: 'gestion-inversiones',
    loadChildren: () => import('./gestion-inversiones/gestion-inversionesmodule').then(m => m.GestionInversionesModule)
  },
  {
    path: 'gestion-dacionpago',
    loadChildren: () => import('./gestion-dacion-pago/gestion-dacionpagomodule').then(m => m.GestionDacionPagoModule)
  },
  {
    path: 'gestion-reclamos',
    loadChildren: () => import('./gestion-reclamos/gestion-reclamos.module').then(m => m.GestionReclamosModule)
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
export class GestionEstructurasModule { }