import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { LoginService } from '../auth/login.service';
const base_url=  environment.apiURL;
@Injectable({
  providedIn: 'root'
})

export class AdministracionService {

  constructor(private http: HttpClient, private loginService: LoginService) { }
  private get authToken(): string {
    return this.loginService.getToken();
  }

  private createHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.authToken}`
    });
  }
  ListarCombos(codigo :string){
    const params = new HttpParams()
    .set('tipoCombo', codigo)
    const headers = this.createHeaders();
     return this.http.get( base_url + '/administracion/listarCombo', { params, headers });
  }
}
