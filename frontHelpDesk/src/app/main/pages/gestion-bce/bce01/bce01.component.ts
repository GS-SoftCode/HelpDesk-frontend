import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Bce01Service } from './bce01.service';

import { saveAs } from 'file-saver';

@Component({
  selector: 'app-bce01',
  templateUrl: './bce01.component.html',
  styleUrls: ['./bce01.component.scss']
})
export class Bce01Component implements OnInit {

  //Ngmodel fecha
  fechaDatos1: string = null;
  fechaDatos2: string = null;
  flagGenerarC04: boolean = false;

  //Datos de Empresa
  public empresa: any = []

  //Datos formulario
  public dacionespago: Array<any> = []

  //Spinner
  showSpinner: boolean = false;

  constructor(
    private C04Service: Bce01Service
  ) { }

  ngOnInit() {
    //Get Empresa - NavBar
    this.C04Service.getEmpresa().subscribe((resp: any) => {
      this.empresa = resp;
    })
  }

  alertWithSuccess(){  

    //Estado TRUE de Spinner
    this.showSpinner = true;

    console.info(this.fechaDatos1)
    console.info(this.fechaDatos2)
    if (this.fechaDatos2 == null) {
      Swal.fire({
        icon: 'info',
        title: 'Aviso',
        text: 'Ingrese una fecha'
      })

      this.showSpinner = false; // Ocultas el spinner

    } else {
      this.C04Service.getDatosBCE01(this.fechaDatos1, this.fechaDatos2).subscribe((resp: any) => {
        this.flagGenerarC04 = true;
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

        
        this.showSpinner = false; // Ocultas el spinner
        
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
    if (this.flagGenerarC04) {//Genera reporte si actualiza la tabla
      if (this.fechaDatos2 == null) {
        Swal.fire({
          icon: 'info',
          title: 'Aviso',
          text: 'Debe generar la informacion en la tabla'
        })
      } else {
        this.C04Service.getDatosGenBCE01(this.fechaDatos2).subscribe((resp: any) => {
          // console.log(resp);
          const blob = new Blob([resp], { type: 'text/plain' });
          var fechaTxt = this.fechaDatos2.split("-");     
          saveAs(blob, 'BCE017777'+fechaTxt[2]+''+fechaTxt[1]+''+fechaTxt[0]+'.txt'); //5290 ReyDavid

          if (resp != null) {
            Swal.fire({
              icon: 'success',
              title: 'Aviso',
              text: 'Estructura BCE01 Generada!'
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
    } else {
      Swal.fire({
        icon: 'info',
        title: 'Aviso',
        text: 'Debe generar la informacion en la tabla'
      })
    }
    
  }

}
