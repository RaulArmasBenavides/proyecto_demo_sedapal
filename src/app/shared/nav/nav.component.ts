import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { LoginService } from 'src/app/services/auth/login.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit, OnDestroy {

  @Input() titulo: string;
  userLoginOn: boolean = false;
  // Define los elementos del menú con sus respectivos permisos
  menus = [
    {
      nombre: 'Listado de Notificaciones',
      url: '/notificaciones',
      requiredPermissions: ['/notificaciones']
    },
    {
      nombre: 'Listado Solicitudes Conciliación',
      url: '/conciliacion',
      requiredPermissions: ['/conciliacion']
    },
    {
      nombre: 'Listado Solicitudes Arbitraje',
      url: '/arbitrajes',
      requiredPermissions: ['/arbitrajes']
    },
    {
      nombre: 'Mantenimiento',
      url: '/mantenimiento',
      requiredPermissions: ['/mantenimiento']
    }
  ];

  constructor(public loginService: LoginService, private router: Router) { }

  ngOnInit() {
    // Otro código de inicialización si es necesario
  }

  ngOnDestroy(): void {
    // No es necesario desuscribirse manualmente aquí
  }

  hasPermissions(requiredPermissions: string[]): boolean {
    const userPermissions = this.loginService.getUserPermissions();
    return requiredPermissions.every(permission => userPermissions.includes(permission));
  }

  // Filtra los elementos del menú según los permisos del usuario
  filteredMenus(): any[] {
    return this.menus.filter(menu => this.hasPermissions(menu.requiredPermissions));
  }
  cerrarSesion() {
    this.loginService.expireSession();
    console.log("sesion: "+sessionStorage.getItem('USER_DATA'));
    sessionStorage.setItem('isLoggedIn', 'false');
    this.loginService.usuarioLogueado = false;
    this.router.navigate(['/iniciar-sesion']);
  }
}
