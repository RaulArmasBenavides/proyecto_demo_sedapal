import {Injectable} from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot} from '@angular/router';
import { LoginService } from 'src/app/services/auth/login.service';

 
@Injectable()
export class AuthGuardInsideService implements CanActivate {

  constructor(private auth: LoginService) {
  }

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // if (!this.auth.isAuthenticated()) {
    //   return true;
    // } else {
    //   return false;
    // }

    return true;
  }
}