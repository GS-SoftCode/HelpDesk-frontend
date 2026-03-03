import { Component, OnInit } from '@angular/core'
import { TicketsService } from '../pages/gestion-tickets/tickets/tickets.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  dataEmpresa: any;
  nomEmpresa: string = 'Institución';
  dataUser: any;
  listTickets: any;
  valTicketsAll: number = 0;
  valTicketsRevision: number = 0;
  valTicketsCompletados: number = 0;
  valTicketsConfirmacion: number = 0;
  valTicketsAbiertos: number = 0;
  valTicketsCancelados: number = 0;

  constructor(
    private ticketsService: TicketsService,
  ) {}

  public contentHeader: object

  // Lifecycle Hooks
  // -----------------------------------------------------------------------------------------------------

  /**
   * On init
   */
  ngOnInit() {

    //Recuperar session del localStorage
    const session = JSON.parse(localStorage.getItem('currentUser'));
    this.ticketsService.getSessionUsuarioActual(session.token).subscribe((resp:any) => {
      if (resp != null) {
        this.dataUser = resp.data;
        console.log('Session Tickets: ', resp.message)
        console.log('Seesion User: ',this.dataUser)

        this.ticketsService.getEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          //Validar si es el resp es null
          if (resp != null) {
            this.dataEmpresa = resp;
            this.nomEmpresa = resp.nomEmpresa;
          }
        });

        this.ticketsService.getAllTicketsEmpresa(this.dataUser.id.codEmpresa).subscribe((resp: any) => {
          this.listTickets = resp;
          if (resp!=null) {
            console.log('TicketsAll:', this.listTickets.length)

            this.valTicketsAll = this.listTickets.length; //Abierto
            this.valTicketsAbiertos = this.contarRegistros(1); //Abierto
            this.valTicketsRevision = this.contarRegistros(2); //Revision
            this.valTicketsConfirmacion = this.contarRegistros(3); //En Confirmacion
            this.valTicketsCompletados = this.contarRegistros(4); //Completado
            this.valTicketsCancelados = this.contarRegistros(5); //Completado
          }
        });

      }
    }),
    (error: HttpErrorResponse) => {
      console.log('Error en servicio tickets')
    };

    // this.contentHeader = {
    //   headerTitle: 'Inicio',
    //   actionButton: true,
    //   breadcrumb: {
    //     type: '',
    //     links: [
    //       {
    //         name: 'Inicio',
    //         isLink: true,
    //         link: '/'
    //       },
    //       {
    //         name: 'Dashboard',
    //         isLink: false
    //       }
    //     ]
    //   }
    // }
  }

  contarRegistros(estado: number): number {
    return this.listTickets.filter(item => item.codEstado === estado).length;
  }

}
