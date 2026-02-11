import { Component, OnInit, Inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { ConciliacionService } from 'src/app/services/conciliacion/conciliacion.service';
import { Router, ActivatedRoute } from '@angular/router';
import { createSesion } from 'src/app/core/model/conciliacion/createSesion.model';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';

@Component({
  selector: 'app-create-sesion',
  templateUrl: './create-sesion.component.html',
  styleUrls: ['./create-sesion.component.css']
})
export class CreateSesionComponent implements OnInit {

  constructor( private conService: ConciliacionService,
    private alertService : AlertHelper,private route: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private archivoService: ArchivoService,
    public dialogRef: MatDialogRef<CreateSesionComponent>,
    ) { }
  sesionForm:FormGroup;
  registro: number;
  ano: number;
  idSesion: number = 0;
  public selectedFile: File | null = null;
  formSubmitted = false;
  ngOnInit() {

    this.sesionForm = new FormGroup({
      nroSesion: new FormControl(null, [Validators.required, Validators.pattern('^[0-9]+(\.[0-9]{1,2})?$')]),
      fechaSesion: new FormControl(null, Validators.required),
      observaciones: new FormControl(null, Validators.required),
      file: new FormControl(null, Validators.required),
    });
  //console.log(this.data.elemento);
    if (this.data != null) {
      console.log(this.data.elemento);
      console.log(this.data.elemento.fechaSesion);
      this.idSesion = this.data.elemento.idSesion;
      this.sesionForm.patchValue({
        idSesion: this.data.elemento.idSesion,
        nroSesion: this.data.elemento.nroSesion,
        fechaSesion: this.data.elemento.fechaSesion,
        observaciones: this.data.elemento.observaciones,
      });
      
      
    }
    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.ano = params['anio'];
      console.log(this.registro, this.ano);
    });
  }

  validateInputNroSesion(event: any) {
    const input = event.target.value;
    if (!/^\d+$/.test(input)) {
      this.sesionForm.patchValue({
        nroSesion: input.replace(/[^\d]/g, '')
      });
    }
  }

  crearSesion(form: createSesion) {
    const { 
      numConciliacion,
      invitacion,
      nroSesion,
      fechaSesion,
      observaciones,
      estado } = this.sesionForm!.value;
      if (!nroSesion || !fechaSesion || !observaciones) {
        this.alertService.BottonCenter("Completa todos los campos obligatorios", "warning");
        return;
      }
      if (!this.data || (this.data && !this.data.elemento)) {
        if (!this.selectedFile) {
          this.alertService.BottonCenter("El archivo es requerido", "warning");
          return;
        }
      }
    const objReq  = {
      idSesion: this.idSesion,
      numConciliacion,
      invitacion,
      registro: this.registro,
      anio: this.ano,
      nroSesion,
      fechaSesion,
      observaciones,
      estado,
      nombreArchivo: this.selectedFile !=null ? this.selectedFile.name : this.data.elemento.nombreArchivo,
    };
    console.log(objReq);
    this.conService.CreateSesion(objReq)
      .subscribe({
        next: (response:any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró la notificación con éxito","success");
          if(this.selectedFile!=null){
            this.subirArchivo();
          }
          this.dialogRef.close();
          window.location.reload();
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al registrar la notificación","warning");
          console.log(`CreateNotificacion.error ${JSON.stringify(e)}`);
        } 
      });
  }
  onSubmitSesion(){
    this.formSubmitted = true;
    this.crearSesion(this.sesionForm.value);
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

  cerrarModal() {
    // Puedes agregar lógica adicional aquí antes de cerrar el modal si es necesario
    this.dialogRef.close();
  }
}
