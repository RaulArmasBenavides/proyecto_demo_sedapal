import { Component, OnInit, Inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EtapaArbitraje } from 'src/app/core/model/arbitrajes/etapaarbitraje.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { TiposCombos } from 'src/app/core/utils/constants';
import { AdministracionService } from 'src/app/services/administracion/administracion.service';
import { ArbitrajeService } from 'src/app/services/arbitrajes/arbitraje.service';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';

@Component({
  selector: 'app-create-etapa',
  templateUrl: './create-etapa.component.html',
  styleUrls: ['./create-etapa.component.css']
})
export class CreateEtapaComponent implements OnInit {

  constructor(
    private arbService: ArbitrajeService,
    private administracionService: AdministracionService,
    public dialogRef: MatDialogRef<CreateEtapaComponent>,
    private alertService: AlertHelper, private router: Router,
    private route: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private archivoService: ArchivoService,) {

  }
  listTipoEtapa: any;
  listTipoArbitro: any;
  listTribunal: any;

  etapaForm: FormGroup;
  private idEtapaArbitraje: number = 0;
  idArbitraje: number;
  registro: number;
  anio: number;
  public selectedFile: File | null = null;
  nombreArchivoSeleccionado: string | null = null;
  formSubmitted = false;
  ngOnInit() {
    this.etapaForm = new FormGroup({
      idEtapaArbitraje: new FormControl(0, Validators.required),
      tipoEtapa: new FormControl('', Validators.required),
      tipoArbitro: new FormControl('', Validators.required),
      secretariaArbitral: new FormControl(null, Validators.required),
      tribunal: new FormControl('', Validators.required),
      listaArbitros: new FormControl(null, Validators.required),
      adjunto: new FormControl(null),
    });
    if (this.data != null) {
      console.log(this.data.elemento);
      console.log(this.data.elemento.nombreArchivo);
      const file = this.data.elemento.file;
      // Crea un objeto File con el nombre del archivo
      const blob = new Blob([file], { type: 'application/pdf' }); // Cambia el tipo según el tipo de archivo
      const newFile = new File([blob], file.split('\\').pop() || 'archivo'); // Obtén el nombre del archivo desde la ruta
      console.log(newFile);

      this.etapaForm.patchValue({
        idEtapaArbitraje: this.data.elemento.idEtapaArbitraje,
        tipoEtapa: this.data.elemento.codigoTipoEtapa,
        tipoArbitro: this.data.elemento.tipoArbitro,
        secretariaArbitral: this.data.elemento.secretariaArbitral,
        tribunal: this.data.elemento.tribunal,
        listaArbitros: this.data.elemento.listaArbitros,
      });
      
      this.nombreArchivoSeleccionado = this.data.elemento.nombreArchivo;
      this.idEtapaArbitraje = this.data.elemento.idEtapaArbitraje;
      console.log(this.data.elemento);
      
      
    }
    this.route.queryParams.subscribe(params => {
      this.idArbitraje = params['idArbitraje'];
      this.anio = params['anio'];
      this.registro = params['registro'];
    });
    console.log(this.idArbitraje);
    this.loadTipoEtapa();
    this.loadTipoArbitro();
    this.loadTribunal();
  }

  private loadTipoEtapa() {
    this.administracionService.ListarCombos(TiposCombos.TIPO_ETAPA)
      .subscribe({
        next: (res: any) => {
          this.listTipoEtapa = res.data;
        },
        error: (error) => console.error(error)
      });
  }

  private loadTipoArbitro() {
    this.administracionService.ListarCombos(TiposCombos.TIPO_ARBITRAJE)
      .subscribe({
        next: (res: any) => {
          this.listTipoArbitro = res.data;
        },
        error: (error) => console.error(error)
      });
  }

  private loadTribunal() {
    this.administracionService.ListarCombos(TiposCombos.TRIBUNAL)
      .subscribe({
        next: (res: any) => {
          this.listTribunal = res.data;
        },
        error: (error) => console.error(error)
      });
  }

  crearEtapa(form: EtapaArbitraje) {
    console.log('ver id antes de guardar');
    console.log(this.idEtapaArbitraje);
    const { id, tipoEtapa, tipoArbitro, secretariaArbitral, tribunal, listaArbitros } = this.etapaForm!.value;
    console.log(tipoArbitro);
    if (!tipoEtapa || !tipoArbitro || !secretariaArbitral || !tribunal || !listaArbitros) {
      this.alertService.BottonCenter("Completa todos los campos obligatorios", "warning");
      return;
    }

    if (!this.data || (this.data && !this.data.elemento)) {
      if (!this.selectedFile) {
        this.alertService.BottonCenter("El archivo es requerido", "warning");
        return;
      }
    }
    
    console.log(this.selectedFile);
    //console.log(this.data.elemento);
    const objReq = {
      idArbitraje: this.idArbitraje,
      idEtapaArbitraje: this.idEtapaArbitraje,
      tipoEtapa: tipoEtapa,
      tipoArbitro: tipoArbitro,
      secretariaArbitral: secretariaArbitral,
      tribunal: tribunal,
      listaArbitros: listaArbitros,
      registro: this.registro,
      anio: this.anio,
      nombreArchivo: this.selectedFile !=null ? this.selectedFile.name : this.data.elemento.nombreArchivo,
    };
    
    console.log(objReq);
    this.arbService.crearEtapa(objReq)
    .subscribe({
      next: (response: any) => {
        console.log(response);
        this.alertService.BottonCenter("Se registró la etapa con éxito", "success");
        if(this.selectedFile!=null){
          this.subirArchivo();
        }  
        this.dialogRef.close();
        window.location.reload();
      },
      error: (e) => {
        this.alertService.BottonCenter("Ocurrió un error al crear etapa", "warning");
        console.error(`crearEtapa.error ${JSON.stringify(e)}`);
      }
    });
  }

  onSubmit() {
    this.formSubmitted = true;
    
    this.crearEtapa(this.etapaForm.value);
  }

  cerrarModal() {
    // Puedes agregar lógica adicional aquí antes de cerrar el modal si es necesario
    this.dialogRef.close();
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
  
  
}
