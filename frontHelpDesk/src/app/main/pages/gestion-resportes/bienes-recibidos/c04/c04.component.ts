import { Component, OnInit } from '@angular/core';
import { C04Service } from './c04.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-c04',
  templateUrl: './c04.component.html',
  styleUrls: ['./c04.component.scss']
})
export class C04Component implements OnInit {

  //Datos formulario
  public dacionespago: Array<any> = []

  //Ngmodel fecha
  fechaDatos: string = null;
  flagGenerarC04: boolean = false;

  //Datos de Empresa
  public empresa: any = []

  constructor(
    private C04Service: C04Service
  ) { }

  ngOnInit() {
    //Get Empresa - NavBar
    this.C04Service.getEmpresa().subscribe((resp: any) => {
      this.empresa = resp;
    })

    //Get all dacionpagos
    this.C04Service.getDacionPago().subscribe((resp: any) => {
      this.dacionespago = resp;
    })
  }

  alertWithSuccess(){  
    if (this.fechaDatos == null) {
      Swal.fire({
        icon: 'info',
        title: 'Aviso',
        text: 'Ingrese una fecha'
      })
      this.flagGenerarC04 = true;

    } else {
      this.C04Service.getDatosC04(this.fechaDatos).subscribe((resp: any) => {
        this.dacionespago = resp;
  
        console.log(this.dacionespago)
  
        if (this.dacionespago.length != 0) {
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

  alertGenEstructuraC04(){
    if (this.fechaDatos == null) {
      Swal.fire({
        icon: 'info',
        title: 'Aviso',
        text: 'Debe generar la informacion en la tabla'
      })
    } else {
      this.C04Service.gestEstructuraC04(this.fechaDatos).subscribe((resp: any) => {
        console.log(resp);
        if (resp.status == 0) {
          Swal.fire({
            icon: 'success',
            title: 'Aviso',
            text: 'Estrcutura C04 Generada!'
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
