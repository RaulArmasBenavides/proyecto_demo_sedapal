import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/auth/login.service';

@Component({
  selector: 'app-navbar-card',
  templateUrl: './navbar-card.component.html',
  styleUrls: ['./navbar-card.component.css'],
  encapsulation : ViewEncapsulation.Emulated
})
export class NavbarCardComponent implements OnInit {

  username: string = "";
	char: string = "";
 
	constructor(
		private router: Router,
		private authService : LoginService
	) {

	}
	ngOnInit(): void {
	  
    this.username = this.authService.getUserName();
	}

 

	logout() {
	    // this.authService.destroyCookie();
		this.router.navigate(['/'])
	}

}
