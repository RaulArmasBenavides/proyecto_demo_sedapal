import { Component, OnInit, Inject } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { createActa } from 'src/app/core/model/conciliacion/createActa.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { ConciliacionService } from 'src/app/services/conciliacion/conciliacion.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';

@Component({
  selector: 'app-create-acta',
  templateUrl: './create-acta.component.html',
  styleUrls: ['./create-acta.component.css']
})
export class CreateActaComponent implements OnInit {

  constructor( private conService: ConciliacionService,
     private alertService: AlertHelper, private route: ActivatedRoute,
     @Inject(MAT_DIALOG_DATA) public data: any,
     private archivoService: ArchivoService,
     public dialogRef: MatDialogRef<CreateActaComponent>,
    ) { }

  ActaForm: FormGroup;
  codArea: any[] = [];
  resultado: any [] = [];
  registro: number;
  ano: number;
  idActaConciliacion: number = 0;  
  public selectedFile: File | null = null;
  formSubmitted = false;
  ngOnInit() {
    this.ActaForm = new FormGroup({
      nroActa: new FormControl(null, [Validators.required, Validators.pattern('^[0-9]+(\.[0-9]{1,2})?$')]),
      fechaActa: new FormControl(null, Validators.required),
      resultado: new FormControl(null, Validators.required),
      observaciones: new FormControl(null, Validators.required),
      file: new FormControl(null, Validators.required),
    });
    if (this.data != null) {
      console.log(this.data.elemento);
      console.log(this.data.elemento.idActaConciliacion);
      this.ActaForm.patchValue({
        idActaConciliacion: this.data.elemento.idActaConciliacion,
        nroActa: this.data.elemento.nroActa,
        fechaActa: this.data.elemento.fechaActa,
        resultado: this.resultado,
        observaciones: this.data.elemento.observaciones,
        file: this.data.elemento.file,
      });
      this.idActaConciliacion = this.data.elemento.idActaConciliacion;
      console.log(this.data.elemento.idActaConciliacion);
      if (this.data.elemento.idActaConciliacion) {
        console.log(this.data.elemento.resultado);
        console.log(this.ActaForm.get('resultado'));
        this.ActaForm.get('resultado').setValue(this.data.elemento.resultado);
        console.log(this.ActaForm.get('resultado').setValue(this.data.elemento.resultado));
        this.ListarCombo();
      }
      
    }
    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.ano = params['anio'];
      console.log(this.registro, this.ano);
    });
    this.ListarCombo();
  }
  validateInputNroActa(event: any) {
    const input = event.target.value;
    if (!/^\d+$/.test(input)) {
      this.ActaForm.patchValue({
        nroActa: input.replace(/[^\d]/g, '')
      });
    }
  }
  onSubmitActa() {
    this.formSubmitted = true;  
    this.crearActa(this.ActaForm.value);
  }
  

  crearActa(form: createActa) {
    const { nroActa,fechaActa, resultado,observaciones, file } = this.ActaForm!.value;

    if (!nroActa || !fechaActa || !resultado || !observaciones) {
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
      idActaConciliacion: this.idActaConciliacion,
      registro: this.registro,
      anio: this.ano,
      nroActa: nroActa,
      fechaActa: fechaActa,
      resultado: resultado,
      observaciones: observaciones,
      nombreArchivo: this.selectedFile !=null ? this.selectedFile.name : this.data.elemento.nombreArchivo,
    };
  
    console.log(objReq);
    this.conService.CreateActa(objReq)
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
  ListarCombo() {
    this.conService.ListarCombos('RESULTADO')
      .subscribe({
        next: (res: any) => {
          console.log(res.data);
          this.resultado = res.data;  // Asigna el arreglo completo
          console.log(this.resultado);
        },
        error: (error) => console.error(error)
      });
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
  cerrarModal() {
    // Puedes agregar lógica adicional aquí antes de cerrar el modal si es necesario
    this.dialogRef.close();
  }

}
