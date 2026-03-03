import { Component, OnInit } from '@angular/core';

import Swal from 'sweetalert2/dist/sweetalert2.js';
import { TicketsService } from './tickets.service';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from 'app/auth/service';


@Component({
  selector: 'app-tickets',
  templateUrl: './tickets.component.html',
  styleUrls: ['./tickets.component.scss']
})
export class TicketsComponent implements OnInit {

  // Lista de etiquetas - Filtro
  etiquetas: string[] = [];
  aux_estados: string[] = [];
  aux_tecnicos: string[] = [];

  //Formulario
  registerForm: FormGroup;
  registerFormComentario: FormGroup;
  registerFormReasignacion: FormGroup;
  submitted = false;
  submittedComentario = false;
  submittedReasignacion = false;

  selectedRecord: boolean = false;

  //Recuperacion datos
  public listTickets: Array<any> = []
  public listTicketsFilter: Array<any> = []
  public listComentarios: Array<any> = []

  //Json to Send
  dataTicket: any;
  dataComentario: any;
  
  //User de sesion
  public dataUser: any;
  public dataEmpresa: any;
  public nomEmpresa: string = 'NaN'
  public estadoEmpresa: string = 'NaN'
  public nomUsuario: string = 'NaN'
  public dataTicketSelected: any;

  //Ticket seleccionado para agregar comentario
  valCodTicket: number = -1;
  statusTicket: string = 'No seleccionado'

  //Lista de estados
  seleccionadoEstadoTicket: string;
  listaEstadoTicket: any; 
  listaTecnicos: any; 
  listaUsuariosEmpresa: any; 

  // = [
  //   // { id: 1, nombre: 'Abierto' }, //Sin asignar
  //   { id: 2, nombre: 'En revisión' },
  //   { id: 3, nombre: 'En confirmación de cliente' },
  //   { id: 4, nombre: 'Completado' },
  //   { id: 5, nombre: 'Cancelado' },
  // ];

  // Paginación Tickets
  page = 1;
  itemsPerPage = 4;
  totalItems = 0; //Llenar con api
  itemsToShow: any;
  // Paginación Tickets
  pageComent = 1;
  itemsPerPageComent = 3;
  totalItemsComent = 0; //Llenar con api

  constructor(
    private TicketsService: TicketsService,
    private formBuilder: FormBuilder,
    private serviceAuth: AuthenticationService

  ) { 
    // this.dataUser = serviceAuth.getUserData();
  }

  getEstadoEmpresa(estadoEmpresa: string){
    if (estadoEmpresa == 'A') {
      return 'Activo'
    } else {
      return 'Desactivo'
    }
  }

  buscarEstadoTicket(id: number): string {
    const estado = this.listaEstadoTicket.find(item => item.codEstado === id);
    return estado ? estado.txtEstado : 'Estado no encontrado';
  }
  buscarTenico(id: number): string {
    const estado = this.listaTecnicos.find(item => item.codTecnico === id);
    return estado ? estado.nomTecnico : 'Tecnico no encontrado';
  }
  buscarUsuarioEmpresa(id: number): string {
    const estado = this.listaUsuariosEmpresa.find(item => item.id.idUsuario === id);
    return estado ? estado.nomUsuario : 'Usuario no encontrado';
  }

  getColorEstado(item: any): string {
    switch (item.codEstado) {
      case 1:
        return '#c0c0c0';
      case 2:
        return '#eda900';
      case 3:
        return '#1688ab';
      case 4:
        return '#4caf50';
      case 5:
        return '#e91e63';
      default:
        return 'black'; // Color predeterminado o el que desees
    }
  }
  getColorTecnico(item: any): string {
    switch (item.codTecnico) {
      case "1":
        return '#1e81b0';
      case "2":
        return '#154c79';
      case "3":
        return '#6fcbe0';
      default:
        return 'black'; // Color predeterminado o el que desees
    }
  }

  //Filtros ====================
  // Función para agregar una etiqueta
  agregarFiltroEstado(opcion: any) {
    // Asegurarse de que la etiqueta no esté duplicada
    if (this.etiquetas.indexOf(opcion.txtEstado) === -1) {
      this.etiquetas.push(opcion.txtEstado); //add en lista
    }    
  }
  agregarFiltroTecnico(opcion: any) {
    // Asegurarse de que la etiqueta no esté duplicada
    if (this.etiquetas.indexOf(opcion.nomTecnico) === -1) {
      this.etiquetas.push(opcion.nomTecnico); //add en lista
    }
  }
  // Función para quitar una etiqueta
  quitarEtiqueta(opcion: string) {
    const index = this.etiquetas.indexOf(opcion);
    if (index !== -1) {
      this.etiquetas.splice(index, 1);

      if (this.etiquetas.length == 0) {
        //Obtener todo los tickets
        this.TicketsService.getAllTicketsEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          if (this.listTickets.length != 0) {
            this.listTickets = resp;
            // Paginación Tickets
            this.totalItems = this.listTickets.length;
          } 
        });
      }
    }
  }

  aplicarFiltro() {
    this.aux_estados = [];
    this.aux_tecnicos = [];
    for (let i = 0; i < this.etiquetas.length; i++) {
      var respEstado = this.listaEstadoTicket.find(item => item.txtEstado === this.etiquetas[i])
      if (respEstado!=null) {this.aux_estados.push(respEstado.codEstado)}
      var respTecnico = this.listaTecnicos.find(item => item.nomTecnico === this.etiquetas[i])
      if (respTecnico!=null) {this.aux_tecnicos.push(respTecnico.codTecnico)}
    }
    console.log('estados:', this.aux_estados)
    console.log('tecnicos:', this.aux_tecnicos)
  
    //Servicio para Filtro de Tickets
    this.TicketsService.getFiltroTicketsEmpresa(this.aux_estados, this.aux_tecnicos, this.dataUser.id.codEmpresa).subscribe((resp: any) => {
      if (resp!=null) {
        this.listTickets = resp;
      }
      //Actualizar tamaño para paginacion
      this.totalItems = this.listTickets.length;
    });
  }

  // buscarTxtEstado(id: number): string {
  //   const estado = this.listaEstadoTicket.find(item => item.codEstado === id);
  //   return estado ? estado.txtEstado : 'Estado no encontrado';
  // }
  // buscarTxttecnico(id: number): string {
  //   const estado = this.listaTecnicos.find(item => item.codTecnico === id);
  //   return estado ? estado.nomTecnico : 'Tecnico no encontrado';
  // }
  //Filtros ====================

  // pageChanged(event: any): void {
  //   const startIndex = (event.page - 1) * this.itemsPerPage;
  //   const endIndex = startIndex + this.itemsPerPage;
  //   this.itemsToShow = this.listTickets.slice(startIndex, endIndex);
  // }

  ngOnInit(): void {

    //paginacion actual
    // this.pageChanged({ page: this.page });

    //Recuperar session del localStorage
    const session = JSON.parse(localStorage.getItem('currentUser'));
    this.TicketsService.getSessionUsuarioActual(session.token).subscribe((resp:any) => {
      if (resp != null) {
        this.dataUser = resp.data;
        console.log('Session Tickets: ', resp.message)
        console.log('Seesion User: ',this.dataUser)
        this.nomUsuario = this.dataUser.nomUsuario;

        //Usuarios por Empresa
        this.TicketsService.getUsuariosEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          if (resp!=null) {
            this.listaUsuariosEmpresa = resp;
            console.log('usr empr:',this.listaUsuariosEmpresa)
            // console.log('get fun:',this.buscarUsuarioEmpresa(1));
          }
        });

        this.TicketsService.getEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          //Validar si es el resp es null
          if (resp != null) {
            this.dataEmpresa = resp;
            // console.log('-- empresa tickets: ', this.dataEmpresa)
            this.nomEmpresa = resp.nomEmpresa;
            this.estadoEmpresa = resp.stsEmpresa;
          }
        });

        this.TicketsService.getAllTicketsEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          this.listTickets = resp;
          if (this.listTickets.length != 0) {

            // Paginación Tickets
            this.totalItems = this.listTickets.length;
            
            Swal.fire({
              position: 'top-end',
              icon: 'success',
              title: 'Tickets actualizados!',
              showConfirmButton: false,
              timer: 500
            })
          } else {
            // Swal.fire({
            //   icon: 'info',
            //   title: 'Aviso',
            //   text: 'No hay tickets almacenados!'
            // })
          }
        });

      }
    }),
    (error: HttpErrorResponse) => {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Error en recuperar los datos!'
      })
    };

    //Estados de tickets
    this.TicketsService.getTicketEstados().subscribe((resp: any) => {
      this.listaEstadoTicket = resp;
    });
    //Tecnicos
    this.TicketsService.getTecnicos().subscribe((resp: any) => {
      this.listaTecnicos = resp;
    });
    

    //Validar Formulario
    this.registerForm = this.formBuilder.group({
      inputTitulo: ['', Validators.required],
      inputDescripcion: ['', Validators.required],
      inputTecnicoTicket: ['', Validators.required],
      inputEstadoTicket: ['', Validators.required],
    });

    //Validar Formulario Comentario
    this.registerFormComentario = this.formBuilder.group({
      inputCodTicketComent: [{value: '', disabled: true}, Validators.required],
      inputComentario: ['', Validators.required],
      inputEstadoTicketCom: ['', Validators.required],
    });

    //Validar Formulario Reasignacion
    this.registerFormReasignacion = this.formBuilder.group({
      inputCodTicketComentRe: [{value: '', disabled: true}, Validators.required],
      inputComentarioRe: [{value: '', disabled: true}, Validators.required],
      inputTecnicoRe: ['', Validators.required],
    });

  }

  get f() { return this.registerForm.controls; }
  get f1() { return this.registerFormComentario.controls; }
  get f2() { return this.registerFormReasignacion.controls; }

  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.registerForm.invalid) {
        return;
    }
    // alert('SUCCESS!! :-)\n\n' + JSON.stringify(this.registerForm.value))
    // console.log(this.registerForm.value) //muestra contenido de form completo

    this.dataTicket = {
      txtTitulo: this.registerForm.value.inputTitulo,
      txtDesc: this.registerForm.value.inputDescripcion,
      fecCreacion: this.getCurrentDate(),
      codCliente: this.dataUser.id.idUsuario, //cod cli de la coop/empresa que solicita
      codTecnico: this.registerForm.value.inputTecnicoTicket,
      codEstado: this.registerForm.value.inputEstadoTicket,
      codEmpresa: this.dataUser.id.codEmpresa, 
    }

    this.TicketsService.createTicket(this.dataTicket).subscribe((resp: any) => {
      console.log(resp);

      if (resp.status == 0) {
        console.log("Ticket creado", this.dataTicket);
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Ticket creado exitosamente!',
          showConfirmButton: false,
          timer: 1500
        })
        //Si es correcto, actualiza tabla
        this.TicketsService.getAllTicketsEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          this.listTickets = resp;
        })

      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Error en guardar ticket!'
        })
      }
    })

  }

  getCurrentDate(): string {
    const currentDate = new Date();
    return currentDate.toISOString(); // Convierte la fecha a formato ISO
  }

  formatTimestamp(timestamp: string): string {
    const date = new Date(timestamp);
    return date.toLocaleString(); // Puedes ajustar el formato según tus necesidades
    // return date.toLocaleString('es-ES', { dateStyle: 'full', timeStyle: 'short' }); 
  }

  onSubmitComentario(){

    this.submittedComentario = true;
    // stop here if form is invalid
    if (this.registerFormComentario.invalid) {
        return;
    }

    //JSON Comentario
    this.dataComentario = {
      ticket: this.valCodTicket,
      txtComentario: this.registerFormComentario.value.inputComentario,
      codUsuario: this.dataUser.codUsuario,
      codCliente: this.dataUser.id.idUsuario, //cod cli de la coop que solicita
      codTecnico: this.dataTicketSelected.codTecnico,
      codEmpresa: this.dataUser.id.codEmpresa
    }

    this.TicketsService.createComentario(this.dataComentario).subscribe((resp: any) => {
      console.log(resp);

      if (resp.status == 0) {
        console.log("Comentario creado", this.dataComentario);
        //Actualiza t¿comentarios de Ticket
        this.TicketsService.getComentariosTicket(this.valCodTicket.toString(), this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          if (resp!=null) {
            this.listComentarios = resp;
            // Paginación Tickets Comentario
            this.totalItemsComent = this.listComentarios.length;
          }
        })

        //Enviar - JSON Update Ticket
        this.dataTicket = {
          codTicket: this.dataTicketSelected.codTicket,
          txtTitulo: this.dataTicketSelected.txtTitulo,
          txtDesc: this.dataTicketSelected.txtDesc,
          fecCreacion: this.dataTicketSelected.fecCreacion,
          codCliente: this.dataUser.id.idUsuario, //cod cli de la coop que solicita
          codTecnico: this.dataTicketSelected.codTecnico,
          codEstado: this.registerFormComentario.value.inputEstadoTicketCom, //Interfaz del otro formulario
          codEmpresa: this.dataUser.id.codEmpresa, 
        }
        // console.log(' -- to update ticket: ', this.dataTicket)
        //Actualizar Estado Ticket
        this.TicketsService.updateTicket(this.dataTicket).subscribe((resp: any) => {
          console.log('-- update: ', resp)
          if (resp!=null) {
            //Actualizar Tickets
            this.TicketsService.getAllTicketsEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
              this.listTickets = resp;
            })
          }
        })

        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Comentario agregado exitosamente!',
          showConfirmButton: false,
          timer: 1500
        })

      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Error al agregar comentario!'
        })
      }
    })


    

  }

  seleccionarRegistro(registro: any) {
    //Get Ticket seleccionado
    this.dataTicketSelected = registro;
    console.log('-- Ticket selctec:', this.dataTicketSelected)
    //Estado de Ticket
    this.statusTicket = this.buscarEstadoTicket(registro.codEstado);
    
    //Habilitar botones
    this.selectedRecord = true;

    this.valCodTicket = registro.codTicket;
    this.TicketsService.getComentariosTicket(registro.codTicket, this.dataUser.id.codEmpresa).subscribe((resp: any) => {
      if (resp != null) {
        this.listComentarios = resp;
        //Comentario cargados !!
        // Paginación Tickets Comentario
        this.totalItemsComent = this.listComentarios.length;
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Error al cargar comentarios!'
        })
      }
    })

    //Visualizar en interfaz - Set codTicket de comentario
    this.registerFormComentario.setValue({
      inputCodTicketComent: [this.valCodTicket],
      inputComentario: [''],
      inputEstadoTicketCom: [''],
    });

    //Visualizar en interfaz - Set codTicket de reasignacion
    this.registerFormReasignacion.setValue({
      inputCodTicketComentRe: [this.valCodTicket],
      inputComentarioRe: 'Reasignacion de ticket',
      inputTecnicoRe: ['']
    });

  }

  onSubmitReasignarTicket(){
    this.submittedReasignacion = true;
    // stop here if form is invalid
    if (this.registerFormReasignacion.invalid) {
        return;
    }

    //Enviar - JSON Comentario
    this.dataComentario = {
      ticket: this.valCodTicket,
      // txtComentario: this.registerFormReasignacion.value.inputComentarioRe, //No se guardaba el texto
      txtComentario: 'Reasignacion de ticket',
      codUsuario: this.dataUser.codUsuario, //usr actual
      codCliente: this.dataUser.id.idUsuario, //Para nombre de cli de coop
      codTecnico: this.registerFormReasignacion.value.inputTecnicoRe,
      codEmpresa: this.dataUser.id.codEmpresa
    }
    this.TicketsService.createComentario(this.dataComentario).subscribe((resp: any) => {
      console.log(resp);
      if (resp.status == 0) {
        console.log("Reasignacion completada", this.dataComentario);
        //Actualiza t¿comentarios de Ticket
        this.TicketsService.getComentariosTicket(this.valCodTicket.toString(), this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          if (resp!=null) {
            this.listComentarios = resp;
            // Paginación Tickets Comentario
            this.totalItemsComent = this.listComentarios.length;
          }
        })
        //Enviar - JSON Update Ticket
        this.dataTicket = {
          codTicket: this.dataTicketSelected.codTicket,
          txtTitulo: this.dataTicketSelected.txtTitulo,
          txtDesc: this.dataTicketSelected.txtDesc,
          fecCreacion: this.dataTicketSelected.fecCreacion,
          codCliente: this.dataUser.id.idUsuario, //cod cli de la coop que solicita
          codTecnico: this.registerFormReasignacion.value.inputTecnicoRe,
          codEstado: 2, //Si se reasigna, es estado 2
          codEmpresa: this.dataUser.id.codEmpresa, 
        }
        // console.log(' -- to update ticket: ', this.dataTicket)
        //Actualizar Estado Ticket
        this.TicketsService.updateTicket(this.dataTicket).subscribe((resp: any) => {
          console.log('-- update: ', resp)
          if (resp!=null) {
            //Actualizar Tickets
            this.TicketsService.getAllTicketsEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
              this.listTickets = resp;
            })

            //Estado de Ticket
            this.statusTicket = this.buscarEstadoTicket(2); //Si se reasigna, es estado 2
          }
        })
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Reasignacion exitoso!',
          showConfirmButton: false,
          timer: 1500
        })

        
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Error al reasignar!'
        })
      }
    })

  }

}
