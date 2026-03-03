import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthenticationService } from 'app/auth/service';
import { environment } from 'environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NavbarService {

  constructor(
    private http: HttpClient,
  ) { }

  getEmpresa(){
    return this.http.get(`${environment.apiUrl}/empresa/get`);
  }

}
