import { Component, OnInit, PipeTransform } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbCalendar, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
import { RegistroInversionesService } from './registro-inversiones.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-registro-inversiones',
  templateUrl: './registro-inversiones.component.html',
  styleUrls: ['./registro-inversiones.component.scss']
})
export class RegistroInversionesComponent implements OnInit {

  data: any;
  balance: string = '0';
  public fechabalance: any = [];
  public fechabalancegraph: any = [];

  //Datos formulario Completo
  public inversiones: Array<any> = []

  //Forms
  registerForm: FormGroup;
  submitted = false;

  //Json to Send
  dataInv: any;

  //Bancos
  banco = "BANCO DEL AUSTRO"

  //Select Data
  listaTipoInstr = [
    {
      "cod": 1,
      "desc": "T01"
    },
    {
      "cod": 2,
      "desc": "T02"
    },
    {
      "cod": 3,
      "desc": "T03"
    },
    {
      "cod": 4,
      "desc": "T12"
    },
  ];

  listaPais = [
    {
      "cod": 593,
      "desc": "ECU"
    }
  ];
  listaCalfRiesgo = [
    {
      "cod": 24,
      "desc": "AAA+"
    },
    {
      "cod": 25,
      "desc": "E"
    },
    {
      "cod": 30,
      "desc": "No Disponible"
    },
    {
      "cod": 15,
      "desc": "A-"
    },
    {
      "cod": 10,
      "desc": "BB"
    },
    {
      "cod": 18,
      "desc": "AA-"
    }
  ];
  listaCalficadoraRiesgo = [
    {
      "cod": 0,
      "desc": "No Disponible"
    },
    {
      "cod": 1,
      "desc": "Standard & Poor's (S & P)"
    },
    {
      "cod": 2,
      "desc": "Moody's"
    },
    {
      "cod": 7,
      "desc": "PCR Pacific"
    },
    {
      "cod": 10,
      "desc": "Microfinanza Rating"
    }
  ];

  listaEstadoTirulo = [
    {
      "cod": 1,
      "desc": "PR"
    },
    {
      "cod": 2,
      "desc": "ER"
    },
    {
      "cod": 3,
      "desc": "GR"
    },
    {
      "cod": 4,
      "desc": "LI"
    }
  ];

  listaCalifRiesgoNormativa = [
    {
      "cod": 1,
      "desc": "A"
    },
    {
      "cod": 2,
      "desc": "B"
    },
    {
      "cod": 3,
      "desc": "C"
    },
    {
      "cod": 4,
      "desc": "D"
    }
  ];

  listaBancos = [
    {
      "cod": 1,
      "nom": "BANCO DE GUAYAQUIL",
    },
    {
      "cod": 2,
      "nom": "BANCO DEL PICHINCHA",
    },
    {
      "cod": 3,
      "nom": "BANCO BOLIVARIANO",
    },
    {
      "cod": 4,
      "nom": "BANCO DEL AUSTRO",
    },
    {
      "cod": 5,
      "nom": "BANCO DEL PACIFICO",
    },
    {
      "cod": 6,
      "nom": "PRODUBANCO",
    },
    {
      "cod": 7,
      "nom": "BANCO DE MACHALA",
    },
    {
      "cod": 8,
      "nom": "BANCO PROMERICA",
    },
    {
      "cod": 9,
      "nom": "BANCO INTERNACIONAL",
    },
    {
      "cod": 10,
      "nom": "UNIBANCO",
    },
    {
      "cod": 11,
      "nom": "BANCO PROCREDIT",
    },
    {
      "cod": 12,
      "nom": "BANCO FOMENTO",
    },
    {
      "cod": 13,
      "nom": "BANCO GENERAL RUMIÑAHUI",
    },
    {
      "cod": 14,
      "nom": "CITIBANK, N.A.",
    },
    {
      "cod": 15,
      "nom": "BANCO DEL LITORAL S.A",
    }
    
  ];

  seleccionadoTipoInstr: string;
  seleccionadoPais: string;
  seleccionadoCalifRiesgo: string;
  seleccionadoCalifadoraRiesgo: string;
  seleccionadoEstadoTitulo: string;
  seleccionadoCalifRiesgNormativa: string
  seleccionadoBanco: string;

  constructor(
    private ScgInversionesService: RegistroInversionesService,
    private formBuilder: FormBuilder
  ){
    
  }

  ngOnInit() {

    //Inicia con datos en tabla
    this.ScgInversionesService.getInversiones().subscribe((resp: any) => {
      this.inversiones = resp;
    })
    
    //Validar Formulario
    this.registerForm = this.formBuilder.group({
      inputNumDep: ['', Validators.required],
      inputNomInstit: ['', Validators.required],
      inputFecEmis: ['', Validators.required],
      inputFecCompra: ['', Validators.required],
      inputTipInstr: ['', Validators.required],
      inputPais: ['', Validators.required],
      inputValNominal: ['', Validators.required],
      inputValCompra: ['', Validators.required],
      inputPerPago: ['', Validators.required],
      inputFecVencimiento: ['', Validators.required],
      inputCalificacionRies: ['', Validators.required],
      inputCalificadoraRies: ['', Validators.required],
      inputFecUltCalif: ['', Validators.required],
      inputValLibros: ['', Validators.required],
      inputCuentContable: ['', Validators.required],
      inputEstadoTitulo: ['', Validators.required],
      inputInteres: ['', Validators.required],
      inputInteresGen: ['', Validators.required],
      inputCalifRiesgNormativa: ['', Validators.required],
      inputProvConst: ['', Validators.required],
    });

  }

  get f() { return this.registerForm.controls; }

  alertWithSuccess(){  
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Error en almacenar los datos!'
    })
  } 

  //Cargar datos a Postgres
  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.registerForm.invalid) {
        return;
    }
    // alert('SUCCESS!! :-)\n\n' + JSON.stringify(this.registerForm.value))
    // console.log(this.registerForm.value) //muestra contenido de form completo

    var getfechaEmi = new Date(this.registerForm.value.inputFecEmis);
    getfechaEmi.setDate(getfechaEmi.getDate() + 2); //dias para agregar a la base
    var fechEmis = getfechaEmi.toLocaleDateString().split("/");
    var fechEmisSet = fechEmis[2]+"-"+fechEmis[1]+"-"+fechEmis[0];

    var getfechaComp = new Date(this.registerForm.value.inputFecCompra);
    getfechaComp.setDate(getfechaComp.getDate() + 2); //dias para agregar a la base
    var fechComp = getfechaComp.toLocaleDateString().split("/");
    var fechCompSet = fechComp[2]+"-"+fechComp[1]+"-"+fechComp[0];

    var getfechaVenc= new Date(this.registerForm.value.inputFecVencimiento);
    getfechaVenc.setDate(getfechaVenc.getDate() + 2); //dias para agregar a la base
    var fechVenc = getfechaVenc.toLocaleDateString().split("/");
    var fechVencSet = fechVenc[2]+"-"+fechVenc[1]+"-"+fechVenc[0];

    var getfechaUltCal= new Date(this.registerForm.value.inputFecUltCalif);
    getfechaUltCal.setDate(getfechaUltCal.getDate() + 2); //dias para agregar a la base
    var fechUltCal = getfechaUltCal.toLocaleDateString().split("/");
    var fechUltCalSet = fechUltCal[2]+"-"+fechUltCal[1]+"-"+fechUltCal[0];
    

    this.dataInv = {
      id: {
          numDeposito: this.registerForm.value.inputNumDep, //123123
          codBanco: this.registerForm.value.inputNomInstit, //codBanco Ej: 1
          fecDeposito: fechEmisSet,
          fecCompra: fechCompSet
      },
      numPlazo: this.registerForm.value.inputPerPago, //25
      codInstrumentoInv: parseInt(this.registerForm.value.inputTipInstr), //1
      codPais: parseInt(this.registerForm.value.inputPais), //1
      valNominal: this.registerForm.value.inputValNominal, //103646.09
      valCompra: this.registerForm.value.inputValCompra, //103646.09
      clasifEmisorDepositario: "EM", //"EM"
      codTipoEmisorDepositarioInv: 1, //1
      fecVencimiento: fechVencSet,
      codCalificacionRiesgoInv: parseInt(this.registerForm.value.inputCalificacionRies), //25
      codCalificadoraRiesgoInv: parseInt(this.registerForm.value.inputCalificadoraRies), //1
      fecUltimaCalificacion: fechUltCalSet,
      codCuentaContable: this.registerForm.value.inputCuentContable.toString(), //"5202300500"
      valLibros: this.registerForm.value.inputValLibros,  //53930.24
      codStsTituloInv: parseInt(this.registerForm.value.inputEstadoTitulo), //1
      valTasaInteresNominal: this.registerForm.value.inputInteres, //7.65
      valInteresGenerado: this.registerForm.value.inputInteresGen, //171.9
      codCalifRiesgoNormativaInv: parseInt(this.registerForm.value.inputCalifRiesgNormativa), //1
      valProvisionConstituida: this.registerForm.value.inputProvConst //103.14
  }

  console.log(this.dataInv)

  // Enviar al backend -- Funcionando!!
  this.ScgInversionesService.postInversiones(this.dataInv).subscribe((resp: any) => {
    console.log(resp);

    if (resp.status == 0) {
      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'Registro de datos exitoso',
        showConfirmButton: false,
        timer: 1500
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

  valuechange(newValue) {
    const mymodel = newValue;
    console.log(newValue)
  }

  //Cargar datos en SELECTS -- Automatizar ======================================
  public cargarGrafico(fecha){
    this.fechabalancegraph.push(fecha);
    this.data = {
        labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre'],
        datasets: [
            {
                label: 'Patrimonio',
                data: [56665, 56659, 56680, 55681, 56656, 56955, 55640,58452,58232,58256],
                fill: false,
                borderColor: '#42A5F5',
                tension: .4
            },
           /* {
                label: 'Second Dataset',
                data: [28, 48, 40, 19, 86, 27, 90],
                fill: false,
                borderColor: '#FFA726',
                tension: .4
            }*/
        ]
    }
  }

}


