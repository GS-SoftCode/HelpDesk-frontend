import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RegistroInversionesService } from 'app/main/pages/gestion-estructuras/gestion-inversiones/registro-inversiones/registro-inversiones.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { I02Service } from './i02.service';

@Component({
  selector: 'app-i02',
  templateUrl: './i02.component.html',
  styleUrls: ['./i02.component.scss']
})
export class I02Component implements OnInit {

  //Datos formulario
  public inversiones: Array<any> = []

  //Datos de Empresa
  public empresa: any = []

  //Ngmodel fecha
  fechaDatos: string = null;
  flagGenerarI01: boolean = false;
  
  constructor(
    private I02Service: I02Service
  ) { }

  ngOnInit() {
    //Get Empresa - NavBar
    this.I02Service.getEmpresa().subscribe((resp: any) => {
      this.empresa = resp;
    })

    this.I02Service.getInversiones().subscribe((resp: any) => {
      this.inversiones = resp;
    })
  }

  alertWithSuccess(){  
    if (this.fechaDatos == null) {
      Swal.fire({
        icon: 'info',
        title: 'Aviso',
        text: 'Ingrese una fecha'
      })
      this.flagGenerarI01 = true;

    } else {
      this.I02Service.getDatosI01(this.fechaDatos).subscribe((resp: any) => {
        this.inversiones = resp;
  
        console.log(this.inversiones)
  
        if (this.inversiones.length != 0) {
          Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: 'Tabla Actualizada !',
            showConfirmButton: false,
            timer: 1500
          })
        } else {
          Swal.fire({
            icon: 'info',
            title: 'Aviso',
            text: 'No hay datos recuperados!'
          })
        }
      }),
      (error: HttpErrorResponse) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Error en recuperar los datos!'
        })
      }
    }    
  } 

  alertGenEstructuraI02(){
    if (this.fechaDatos == null) {
      Swal.fire({
        icon: 'info',
        title: 'Aviso',
        text: 'Debe generar la informacion en la tabla'
      })
    } else {
      this.I02Service.gestEstructuraI01(this.fechaDatos).subscribe((resp: any) => {
        console.log(resp);
        if (resp.status == 0) {
          Swal.fire({
            icon: 'success',
            title: 'Aviso',
            text: 'Estrcutura I02 Generada!'
          })
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Error respuesta de servidor!'
          })
        }
      }),(error: HttpErrorResponse) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Error en generar la estructura!'
        })
      }
    }
  }
}
