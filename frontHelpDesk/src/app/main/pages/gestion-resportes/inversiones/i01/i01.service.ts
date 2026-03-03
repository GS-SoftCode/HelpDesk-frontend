import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';

@Injectable({
  providedIn: 'root'
})
export class I01Service {

  constructor(private http: HttpClient) { }

  getInversiones(){
    return this.http.get(`${environment.apiUrl}/inversiones/listar`);
  }

  getDatosI01(fecha: string){
    return this.http.get(`${environment.apiUrl}/inversiones/listarI01/`+fecha);
  }

  getEmpresa(){
    return this.http.get(`${environment.apiUrl}/empresa/get`);
  }

  gestEstructuraI01(fecha: string){
    return this.http.get(`${environment.apiUrl}/inversiones/generarI01/`+fecha);
  }

}
