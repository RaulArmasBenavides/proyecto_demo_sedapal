import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/auth/login.service';
import { LoginRequest } from 'src/app/core/model/auth/loginRequest';
import { AlertHelper } from 'src/app/core/utils/alert.helper';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginError: string = "";

  loginForm = this.formBuilder.group({
    username: ['', [Validators.required]],
    password: ['', Validators.required]
  });

  constructor(private formBuilder: FormBuilder,
    private router: Router,
    private loginService: LoginService,
    private alertService: AlertHelper,
  ) { }
  isusernameFocused: boolean = false;
  isPasswordFocused: boolean = false;
  ngOnInit() {
    const storedToken = this.loginService.getToken();
    if (storedToken) {
      this.loginService.setToken(storedToken);
    }
  }

  get username() {
    return this.loginForm.controls.username;
  }

  get password() {
    return this.loginForm.controls.password;
  }

  login() {
    if (this.loginForm.valid) {
      const enteredusername = this.loginForm.value.username;
      const enteredPassword = this.loginForm.value.password;
      
        const credentials: LoginRequest = {
          username: enteredusername,
          password: enteredPassword
        };

        this.loginService.login(credentials).subscribe({
          next: (userData) => {
            this.loginService.usuarioLogueado = true;
            sessionStorage.setItem('isLoggedIn', 'true');
            console.log('Token');
            console.log(userData.resultado.token);
            
            // Asegúrate de que userData es del tipo esperado
            console.log(typeof userData);
        
            // Asegúrate de que el servicio realmente tiene el token
            //console.log(this.loginService.getToken());
            sessionStorage.setItem(userData.token, userData.resultado.token);
            console.log(sessionStorage.setItem(userData.token, userData.resultado.token));
            sessionStorage.setItem(userData.nombUsuario,userData.resultado.userProfile.nombUsuario);
            sessionStorage.setItem("PERMISOS", JSON.stringify(userData.resultado.permisos));
            this.loginService.setToken(sessionStorage.setItem(userData.token, userData.resultado.token));
        
            console.log(userData.resultado.userProfile.nombUsuario);
            console.log(userData.resultado.token);
            
            console.log(userData);
          },
          error: (errorData) => {
            sessionStorage.setItem('isLoggedIn', 'false');
            console.error(errorData);
            this.loginError = errorData;
          },
          complete: () => {
            console.info("Login Completo");
            this.router.navigateByUrl('/inicio');
            this.loginForm.reset();
          }
        });
        
    } else {
      this.loginForm.controls['username'].markAsTouched();
      this.loginForm.controls['password'].markAsTouched();
    }
  }




}
