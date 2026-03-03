import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { RegistroReclamosService } from './registro-reclamos.service';

@Component({
  selector: 'app-registro-reclamos',
  templateUrl: './registro-reclamos.component.html',
  styleUrls: ['./registro-reclamos.component.scss']
})
export class RegistroReclamosComponent implements OnInit {

  //Values front
  numReclamo: number; //temp
  
  //Datos formulario Completo
  public reclamos: Array<any> = []

  //Forms
  registerForm: FormGroup;
  submitted = false;

  //Json to Send
  dataReclamo: any;

  //Select Data
  listaTipoReclamo = [
    {
      "cod": "L",
      "desc": "Local"
    },
    {
      "cod": "I",
      "desc": "Internacional"
    },
  ];

  listaCanalReclamo = [
    {
      "cod": 1,
      "desc": "Presencial"
    }
  ];

  listaEstadoReclamo = [
    {
      "cod": "T",
      "desc": "En Trámite"
    },
    {
      "cod": "R",
      "desc": "Resuelto"
    }
  ];

  listaTipoResRec = [
    {
      "cod": 1,
      "desc": "Favorable"
    },
    {
      "cod": 2,
      "desc": "Desfavorable"
    },
    {
      "cod": 3,
      "desc": "Parcialmente favorable"
    },
    {
      "cod": 4,
      "desc": "Desistimiento"
    }
  ];

  seleccionadoCanalReclamo: string;
  seleccionadoTipoTran: string;
  seleccionadoEstadoRec: string;
  seleccionadoTipoResRec: string;

  constructor(
    private SgfReclamosService: RegistroReclamosService,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit() {

    //Inicia con datos en tabla
    this.SgfReclamosService.getReclamos().subscribe((resp: any) => {
      this.reclamos = resp;
      if (this.reclamos.length != 0) {
        this.numReclamo = this.reclamos[this.reclamos.length-1].id.numReclamo +1
        console.log(this.numReclamo);
      } else {
        this.numReclamo = 1
      }
    })
    

    //Validar Formulario
    this.registerForm = this.formBuilder.group({
      inputNumReclamo: ['', Validators.required],
      inputCodSocio: ['', Validators.required],
      inputCanalRec: ['', Validators.required],
      inputFecReclamo: ['', Validators.required],
      inputTipoTransaccion: ['', Validators.required],
      inputConcepto: ['', Validators.required],
      inputEstadoReclamo: ['', Validators.required],
      inputFecRespRec: ['', Validators.required],
      inputTipoResRec: ['', Validators.required],
      inputValResti: ['', Validators.required],
      inputValIntRest: ['', Validators.required],
      inputValTot: ['', Validators.required],
    });
  }

  get f() { return this.registerForm.controls; }

  //Cargar datos a Postgres
  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.registerForm.invalid) {
        return;
    }
    // alert('SUCCESS!! :-)\n\n' + JSON.stringify(this.registerForm.value))
    // console.log(this.registerForm.value) //muestra contenido de form completo

    var getfechaRec = new Date(this.registerForm.value.inputFecReclamo);
    getfechaRec.setDate(getfechaRec.getDate() + 2); //dias para agregar a la base
    var fechRec = getfechaRec.toLocaleDateString().split("/");
    var fechRecSet = fechRec[2]+"-"+fechRec[1]+"-"+fechRec[0];

    var getfechaRespRec = new Date(this.registerForm.value.inputFecRespRec);
    getfechaRespRec.setDate(getfechaRespRec.getDate() + 2); //dias para agregar a la base
    var fechRespRec = getfechaRespRec.toLocaleDateString().split("/");
    var fechRespRecSet = fechRespRec[2]+"-"+fechRespRec[1]+"-"+fechRespRec[0];

    this.dataReclamo = {
      id: {
        numReclamo: this.registerForm.value.inputNumReclamo,
        codSocio: this.registerForm.value.inputCodSocio,
      },
      canalReclamo: this.registerForm.value.inputCanalRec,
      fecReclamo: fechRecSet,
      tipoTransaccion: this.registerForm.value.inputTipoTransaccion,
      concepto: this.registerForm.value.inputConcepto,
      stsReclamo: this.registerForm.value.inputEstadoReclamo,
      fecRespuestaReclamo: fechRespRecSet,
      tipoResolucionReclamo: this.registerForm.value.inputTipoResRec,
      valRestituido: this.registerForm.value.inputValResti,
      valInteresRestituido: this.registerForm.value.inputValIntRest,
      valTotalRestituido: this.registerForm.value.inputValTot
    }

    console.log(this.dataReclamo)


    // Enviar al backend -- Funcionando!!
    this.SgfReclamosService.postReclamos(this.dataReclamo).subscribe((resp: any) => {
      console.log(resp);

      if (resp.status == 0) {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Registro de datos exitoso',
          showConfirmButton: false,
          timer: 1500
        })
        //Si es correcto, actualiza tabla
        this.SgfReclamosService.getReclamos().subscribe((resp: any) => {
          this.reclamos = resp;
          if (this.reclamos.length != 0) {
            this.numReclamo = this.reclamos[this.reclamos.length-1].id.numReclamo +1
            console.log(this.numReclamo);
          } else {
            this.numReclamo = 1
          }
        })
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Error en almacenar los datos!'
        })
      }
    })

  }
}
