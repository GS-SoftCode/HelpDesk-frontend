import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Bce02Service } from './bce02.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';

import { saveAs } from 'file-saver';

@Component({
  selector: 'app-bce02',
  templateUrl: './bce02.component.html',
  styleUrls: ['./bce02.component.scss']
})
export class Bce02Component implements OnInit {

  //Ngmodel fecha
  fechaDatos1: string = null;
  fechaDatos2: string = null;
  flagGenerarBCE02: boolean = false;

  //Datos de Empresa
  public empresa: any = []

  //Datos formulario
  public opCredi: Array<any> = []

  //Spinner
  showSpinner: boolean = false;

  constructor(
    private Bce02Serv: Bce02Service
  ) { }

  ngOnInit() {
    //Get Empresa - NavBar
    this.Bce02Serv.getEmpresa().subscribe((resp: any) => {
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
      this.Bce02Serv.getDatosBCE01(this.fechaDatos1, this.fechaDatos2).subscribe((resp: any) => {
        this.flagGenerarBCE02 = true;
        this.opCredi = resp;
  
        console.log(this.opCredi)
  
        if (this.opCredi.length != 0) {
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

  
  alertGenEstructuraBCEC02(){
    if (this.flagGenerarBCE02) {//Genera reporte si actualiza la tabla
      if (this.fechaDatos2 == null) {
        Swal.fire({
          icon: 'info',
          title: 'Aviso',
          text: 'Debe generar la informacion en la tabla'
        })
      } else {
        this.Bce02Serv.getDatosGenBCE01(this.fechaDatos2).subscribe((resp: any) => {
          // console.log(resp);
          const blob = new Blob([resp], { type: 'text/plain' });
          var fechaTxt = this.fechaDatos2.split("-");     
          saveAs(blob, 'BCE027777'+fechaTxt[2]+''+fechaTxt[1]+''+fechaTxt[0]+'.txt');

          if (resp != null) {
            Swal.fire({
              icon: 'success',
              title: 'Aviso',
              text: 'Estructura BCE02 Generada!'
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
