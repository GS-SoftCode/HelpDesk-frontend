import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TicketsService {

  constructor(private http: HttpClient) { }

  getDatosBCE01(fecha1: string, fecha2: string){
    return this.http.get(`${environment.apiUrl}/BCE/01/`+fecha1+`/`+fecha2); //Usar fechas para la ejecucion del procedimiento y carga al front
  }
  
  getDatosGenBCE01(fecha2: string){
    return this.http.get(`${environment.apiUrl}/BCE/generar01/`+fecha2, { responseType: 'text' });
  }

  
  //Get Session ===
  getSessionUsuarioActual(token: string){
    const params = new HttpParams()
      .set('token', decodeURIComponent(token))
    return this.http.post(`${environment.apiUrl}/login/mostrar`, params);
  }
  
  //Get All Tickets by Empresa
  getAllTicketsEmpresa(codEmpresa: string){
    const params = new HttpParams()
      .set('codigo', codEmpresa)
    return this.http.post(`${environment.apiUrl}/tickets/get`, params);
  }
  //Get Filtro Tickets
  getFiltroTicketsEmpresa(listaEstados: any, listaTecnicos: any, codEmpresa: string){
    const params = new HttpParams()
      .set('estados', listaEstados)
      .set('tecnicos', listaTecnicos)
      .set('codigo', codEmpresa)
    return this.http.post(`${environment.apiUrl}/tickets/filtrar`, params);
  }
  
  //Get All Comentarios de Ticket by Empresa
  getComentariosTicket(codTicket: string, codEmpresa: string){
    const params = new HttpParams()
      .set('ticket', codTicket)
      .set('codigo', codEmpresa)
    return this.http.post(`${environment.apiUrl}/detalle/get`, params);
  }

  //Create Tickets
  createTicket(body){
    return this.http.post(`${environment.apiUrl}/tickets/crear`, body);
  }

  //Create Comentario
  createComentario(body){
    return this.http.post(`${environment.apiUrl}/detalle/crear`, body);
  }



  //Get nom Empresa
  getEmpresa(codEmpresa: string){
    const params = new HttpParams()
      .set('codigo', codEmpresa)
    return this.http.post(`${environment.apiUrl}/empresas/get`, params)
  }

  //Get Usuarios de Empresa
  getUsuariosEmpresa(codEmpresa: string){
    const params = new HttpParams()
      .set('codigo', codEmpresa)
    return this.http.post(`${environment.apiUrl}/usuarios/get`, params)
  }

  updateTicket(ticket: any){
    return this.http.post(`${environment.apiUrl}/tickets/modificar`, ticket)
  }

  //Get Ticket Estados
  getTicketEstados(){
    return this.http.get(`${environment.apiUrl}/tickets/estados`)
  }
  //Get Tecnicos
  getTecnicos(){
    return this.http.get(`${environment.apiUrl}/tecnicos`)
  }

}
