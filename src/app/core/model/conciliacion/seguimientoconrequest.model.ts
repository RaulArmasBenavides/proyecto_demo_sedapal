export class  SeguimientoConRequestModel {
    registro: string;
    anio : string;
    constructor(data: any) {
      this.registro = data.registro || "";
      this.anio = data.anio || "";
    }
 }