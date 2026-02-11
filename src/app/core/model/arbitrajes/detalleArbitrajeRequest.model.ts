export class  DetalleArbitrajeRequestModel {
    registro: number;
    anio: number;
    constructor(data: any) {
      this.registro = data.registro || 0;
      this.anio = data.anio || 0;
    }
 }
