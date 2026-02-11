import { Injectable } from '@angular/core';
import { LoginRequest } from '../../core/model/auth/loginRequest';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject, EMPTY, of } from 'rxjs';
import { User } from '../../core/model/auth/user';
import { tap, catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
const base_url = environment.apiURLLogin;

@Injectable({
  providedIn: 'root'
})

export class LoginService {
  private authTokenKey = 'TOKEN_NOTIF';
  private authToken: string;
  currentUserLoginOn: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  private _expired: boolean;
  currentUserData: BehaviorSubject<User> = new BehaviorSubject<User>({ id: 0, nombUsuario: '', resultado: '', permisos: '' });

  private expiresAt: number;
  private authenticated: boolean;
  usuarioLogueado: boolean = false;
  constructor(private http: HttpClient, private alertService: AlertHelper) {
    console.log('LoginService constructor');
    this.authToken = sessionStorage.getItem(this.authTokenKey) || '';
    console.log('Initial authToken:', this.authToken);
  }
  estaLogueado(): boolean {
    return this.usuarioLogueado;
  }
  login(credentials: LoginRequest): Observable<User> {
    console.log('credenciales');
    console.log(credentials);
    console.log(base_url + '/login', credentials);
    return this.http.post<any>(base_url + '/login', credentials).pipe(
      tap((response) => {
        const userData: User = response.resultado.userProfile;
        userData.token = response.resultado.token;
        this.authToken = userData.token;
        this.setToken(this.authToken);
        this.currentUserData.next(userData);
        this.currentUserLoginOn.next(true);
      }),
      catchError((error: Observable<any>) => {         // Manejo del error utilizando el servicio utilitario        
        this.alertService.BottonCenter("Usuario o contraseña incorrectos, por favor vuelva a ingresar.", "warning");
        setTimeout(() => {       console.log('Two seconds passed');
        window.location.reload();
       }, 2000);
        
        return error;
        
      }),
    );
  }

  /*login(credentials: LoginRequest): Observable<User>{
    console.log('CREDENCIALES');
    console.log(credentials);
    return this.http.post<User>(base_url + '/auth/login',credentials);
  }*/

  getToken(): string {
    console.log('Ver Token de Inicio');
    console.log(this.authToken);
    return this.authToken;
  }


  get userData(): Observable<User> {
    return this.currentUserData.asObservable();
  }

  get userLoginOn(): Observable<boolean> {
    return this.currentUserLoginOn.asObservable();
  }

  expireSession() {
    this.deleteSession();
    this._expired = true;
  }
  get isLoggedIn(): boolean {
    // Check if current date is before token
    // expiration and user is signed in locally
    return (Date.now() < this.expiresAt) && this.authenticated;
  }
  get expired(): boolean {
    return this._expired;
  }
  deleteSession() {
    // remove user from local storage to log user out
    this.authenticated = false;
    this.expiresAt = null;
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('expiresIn');
    sessionStorage.removeItem('credenciales');
    sessionStorage.removeItem('modulos');
    sessionStorage.removeItem('PERMISOS');
    sessionStorage.removeItem('TOKEN_NOTIF');
    
    sessionStorage.removeItem('USER_DATA');
    sessionStorage.clear();
  }

  getUserName() {
    return sessionStorage.getItem("nombUsuario").toString();
  }

  setUserName(name: any) {
    sessionStorage.setItem("nombUsuario", name);
  }

  setToken(token: any) {
    console.log('TOKEN');
    console.log(token);
    if (token !== undefined && token !== null) {
      console.log(token);
      this.authToken = token;
    }

    sessionStorage.setItem(this.authTokenKey, this.authToken);
    // Almacena la información del usuario en sessionStorage para recuperarla después
    sessionStorage.setItem('USER_DATA', JSON.stringify(this.currentUserData.getValue()));
  }



  public isAuthenticated(): boolean {
    if (sessionStorage.getItem(`NAME_USER`)) {
      const session = JSON.parse(sessionStorage.getItem(`NAME_USER`));
      return new Date().getTime() < session.expires_at;
    } else {
      return false;
    }
  }


  hasPermissions(requiredPermissions: string[]): boolean {
    const userPermissions = this.getUserPermissions();
    /*console.log('Ver PErmisos');
    console.log(requiredPermissions);
    console.log(userPermissions);*/
    return requiredPermissions.every(permission => userPermissions.includes(permission));
  }

  getUserPermissions(): string[] {
    const userProfile = this.currentUserData.getValue();
    console.log(this.currentUserData.getValue());
    if (userProfile && userProfile.permisos) {
      return userProfile.permisos;
    } else {
      const datosUsuario = JSON.parse(sessionStorage.getItem('USER_DATA'));
      this.currentUserData.next(datosUsuario);
      return datosUsuario.permisos;
    }
  }
}
