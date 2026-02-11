import { Component, OnInit } from '@angular/core';
import { MantenimientoService } from 'src/app/services/mantenimiento/mantenimiento.service';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { forEach } from '@angular/router/src/utils/collection';
@Component({
  selector: 'app-mant-tablas',
  templateUrl: './mant-tablas.component.html',
  styleUrls: ['./mant-tablas.component.css']
})
export class MantTablasComponent implements OnInit {
  estadoDePAS: string[] = [];
  tipologiaInfraccion: string[] = [];
  plazos: string[] = [];
  newItem: string = '';
  newInfraccion: string = '';
  newPlazo: string = '';
  codPerfil: any;
  condicionParaHabilitarBoton: boolean = false;
  guardarCodigoEstado: string[] =[];
  constructor(private mantService: MantenimientoService, private alertService: AlertHelper) { }
  ngOnInit() {
    this.codPerfil = sessionStorage.getItem('USER_DATA');
    const objeto = JSON.parse(this.codPerfil);
    console.log(objeto.codPerfil);
    if(objeto.codPerfil == this.mantService.codPerfil){
      console.log(objeto.codPerfil);
      console.log(this.mantService.codPerfil);
      this.condicionParaHabilitarBoton = true;
    }
    this.LeerListas();
  }

  // Generic method to add an item to any of the lists
  addItem(list: string[], newItem: string): void {
    let mensaje: boolean = false;
    if (newItem.trim().length > 0) {
      list.forEach(function (value) {    
        if(value == newItem){
          mensaje = true;
        }
        console.log(value);
      });
      if(mensaje){
        this.alertService.BottonCenter("No se pueden agregar duplicados","warning");
        return;
      }
      list.push(newItem.trim());
      this.clearInput(newItem);
    }
  }

  // Generic method to remove an item from any of the lists
  removeItem(list: string[], index: number): void {
    list.splice(index, 1);
  }

  removeItemEstadoPas(list: any[], index: number): void {
    const codigoAEliminar = this.guardarCodigoEstado[index];
    console.log(codigoAEliminar);
    if (codigoAEliminar) {
      this.mantService.validarEstadoPas(codigoAEliminar).subscribe({
        next: (response: any) => {
          console.log(response.data.valor);
          if (response.data.valor !== 0) {
            this.alertService.BottonCenter("No se puede eliminar este elemento porque esta siendo usado", "warning");
            
          } else {
            list.splice(index, 1);
          }
        },
        error: (error) => {
          console.error("Error al validar el estado", error);
          this.alertService.BottonCenter("Error al validar el estado", "error");
        }
      });
    }
  }
  

  // Method to clear the corresponding input
  clearInput(property: string): void {
    this[property] = ''; // Use bracket notation to access the property of the component
  }

  guardarCambios(registros: string[], parametro: string) {
    console.log("Ver datos");
    console.log(registros);
    console.log(parametro);
    let mensaje: boolean = false;
    this.mantService.ActualizarTabla(registros, parametro).subscribe({
      next: (response: any) => {
        registros.forEach(function (value) {    
          if(value == parametro){
            mensaje = true;
          }
          console.log(value);
        });
        if(mensaje){
          this.alertService.BottonCenter("No se pueden agregar duplicados","warning");
          return;
        }else{
          console.log(response);
        this.alertService.BottonCenter("Se realizó con éxito", "success");
        }
        
      },
      error: (e) => {
        this.alertService.BottonCenter("Ocurrió un error al realizar la acción", "warning");
        console.log(`ActualizarTabla.error ${JSON.stringify(e)}`);
      }
    });
  }

  LeerListas() {
    this.loadEstadoDePAS();
    this.loadPlazos();
    this.loadTipologiaInfraccion();
  }

  private loadEstadoDePAS(): void {
    this.mantService.ListarCombos('ESTADOS').subscribe({
      next: (data: any) => {
        console.log('Ver datos ESTADOS');
        console.log(data);
        this.estadoDePAS = data.data.map(item => item.descripcion);
        this.guardarCodigoEstado = data.data.map(item => item.descripcion && item.codigo)
        console.log(this.guardarCodigoEstado);
      },
      error: (error) => console.error(error)
    });
  }

  private loadPlazos(): void {
    this.mantService.ListarCombos('PLAZOS').subscribe({
      next: (data: any) => {
        console.log('Ver datos PLAZOS');
        console.log(data);
        this.plazos = data.data.map(item => item.descripcion);
      },
      error: (error) => console.error(error)
    });
  }

  private loadTipologiaInfraccion(): void {
    this.mantService.ListarCombos('TIPOLOGIA').subscribe({
      next: (data: any) => {
        console.log('Ver datos TIPOLOGIA');
        console.log(data);
        this.tipologiaInfraccion = data.data.map(item => item.descripcion);
      },
      error: (error) => console.error(error)
    });
  }



}