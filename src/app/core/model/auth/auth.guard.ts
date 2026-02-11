// authorization.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { LoginService } from 'src/app/services/auth/login.service'; 

@Injectable({
  providedIn: 'root'
})
export class AuthorizationGuard implements CanActivate {

  constructor(private loginService: LoginService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const requiredPermissions: string[] = route.data.requiredPermissions;
    console.log('Ver Permisos');
    console.log(requiredPermissions);
    // Verifica si el usuario tiene los permisos necesarios
    console.log(this.loginService.estaLogueado());
    console.log("sesion: "+sessionStorage.getItem('USER_DATA'));
    console.log(this.loginService.expired);
    console.log(sessionStorage.getItem('isLoggedIn'));
    const str: string = sessionStorage.getItem('isLoggedIn');
    const booleanValue: boolean = str === "true";
    console.log(booleanValue); // Salida: false
    if(!booleanValue){
      this.router.navigate(['/iniciar-sesion']);
      return false;
    }
    console.log(this.loginService.hasPermissions(requiredPermissions));
    if (this.loginService.hasPermissions(requiredPermissions)) {
      return true;
    }
    

    // Redirige a una página de acceso denegado o a otra página según tus necesidades
    return true;
  }
}
