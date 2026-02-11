export class  TrazabilidadRequestModel {
    registro: number;
    anio: number;
    codPlazo: string;
    constructor(data: any) {
      this.registro = data.registro || 0;
      this.anio = data.anio || 0;
      this.codPlazo = data.codPlazo || "";
    }
 } 
