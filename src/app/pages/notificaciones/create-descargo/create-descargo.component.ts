import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';
import { CreateDescargo } from 'src/app/core/model/notificaciones/createDescargo.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { LoginService } from 'src/app/services/auth/login.service';
import { NotificacionService } from 'src/app/services/notificaciones/notificacion.service';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';
@Component({
  selector: 'app-create-descargo',
  templateUrl: './create-descargo.component.html',
  styleUrls: ['./create-descargo.component.css'],
  providers: [
    // ... otros proveedores
    DatePipe,
  ],
})
export class CreateDescargoComponent implements OnInit {

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<CreateDescargoComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private login: LoginService,
    private notifService: NotificacionService,
    private archivoService: ArchivoService,
    private alertService: AlertHelper,
    private route: ActivatedRoute,
    private router: Router,
    private datePipe: DatePipe,
  ) { }
  tipologiaDescripcion: string[] = [];
  codArea: any[] = [];
  descargoForm: FormGroup;
  registro: number;
  ano: number;
  idSeguimiento: number;
  Files: File[] = [];
  public selectedFile: File | null = null;
  ngOnInit() {
    console.log(this.data);
    this.idSeguimiento = this.data.idSeguimiento;
    this.descargoForm = new FormGroup({
      idSeguimiento: new FormControl(null, Validators.required),
      registro: new FormControl(null, Validators.required),
      anio: new FormControl(null, Validators.required),
      codArea: new FormControl(null, Validators.required),
      fechaRespuesta: new FormControl(null, Validators.required),
      comentarios: new FormControl(null, Validators.required),
      file: new FormControl([null], Validators.required),
    });
    console.log(this.idSeguimiento);
    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.ano = params['ano'];
      console.log(this.registro, this.ano);
      this.descargoForm.patchValue({
        registro: this.registro,
        anio: this.ano,
      });
      // Resto del código, puedes usar this.numeroNotificacion y this.ano en este punto

    });
    this.ListarCombo();
  }
  onSubmitDescargo() {
    console.log(this.idSeguimiento);
    this.descargoForm.value.idSeguimiento = this.idSeguimiento;
    console.log(this.descargoForm);

  
    
    this.createDescargo(this.descargoForm.value);
  }
  createDescargo(form: CreateDescargo) {
    console.log(this.idSeguimiento);
    const { registro, fechaRespuesta, codArea, comentarios, anio } = this.descargoForm!.value;

    const objReq = {
      idSeguimiento: this.idSeguimiento,
      registro: registro,
      anio: anio,
      codArea: codArea,
      fechaRespuesta: fechaRespuesta,
      comentarios: comentarios,
      nombreArchivo: this.selectedFile.name,
    };
    if (!registro || !anio || !codArea || !fechaRespuesta || !comentarios) {
      this.alertService.BottonCenter("Completa todos los campos obligatorios", "warning");
      return;
    }
    if (!this.selectedFile) {
      this.alertService.BottonCenter("El archivo es requerido", "warning");
      return;
    }
    console.log(objReq);
    this.notifService.CreateDescargo(objReq)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró con éxito", "success");

          // Después de guardar los datos, llama al método subirArchivo
          this.subirArchivo();

          this.dialogRef.close();
          window.location.reload();
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al registrar la notificación", "warning");
          console.log(`CreateNotificacion.error ${JSON.stringify(e)}`);
        }
      });
  }

  subirArchivo() {
    // Asegúrate de preparar los datos necesarios para el método guardarDescargo

    const formData = new FormData();
    formData.append('file', this.selectedFile); // Asegúrate de tener el archivo correcto aquí
    console.log(this.selectedFile);
    console.log(formData);
    this.archivoService.guardarDescargoConArchivo(formData)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.alertService.BottonCenter("Se subió el archivo con éxito", "success");
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al subir el archivo", "warning");
          console.log(`guardarDescargoConArchivo.error ${JSON.stringify(e)}`);
        }
      });
  }

  /*createDescargo(form: CreateDescargo) {
    const { codArea, fechaRespuesta, comentarios } = this.descargoForm!.value;
    console.log(this.descargoForm);
    console.log(this.Files);
    //this.selectedFile.
    this.Files.forEach(element  =>{


   
    const formData = new FormData();
    formData.append('file', element);
    console.log(formData);
    this.notifService.CreateDescargo(formData)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró seguimiento con éxito", "success");
          //this.router.navigate(['/']);
          this.dialogRef.close();
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al seguimiento de la notificación", "warning");
          console.log(`CreateDescargo.error ${JSON.stringify(e)}`);
        }
      });
    });
  }*/




  ListarCombo() {
    this.notifService.ListarCombos('AREA')
      .subscribe({
        next: (res: any) => {
          console.log(res.data);
          this.codArea = res.data;  // Asigna el arreglo completo
          console.log(this.codArea);
        },
        error: (error) => console.error(error)
      });
  }


  cerrarModal() {
    // Puedes agregar lógica adicional aquí antes de cerrar el modal si es necesario
    this.dialogRef.close();
  }



  private formatFecha(fecha: string): string {
    const parts = fecha.split('/');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return fecha; // Devuelve la fecha sin cambios si el formato no es válido
  }

  onFileChange(event: any) {
    const fileInput = event.target;
    console.log(fileInput.files)
    if (fileInput.files.length > 0) {
      // Almacena el archivo seleccionado en la propiedad selectedFile
      this.selectedFile = fileInput.files[0];
      console.log(fileInput)
      console.log(this.selectedFile);
      const formData = new FormData();
      formData.append("file", fileInput.files[0]);
      console.log(formData);

    }
  }
}
