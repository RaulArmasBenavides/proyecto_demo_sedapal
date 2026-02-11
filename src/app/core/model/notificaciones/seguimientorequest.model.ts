export class  SeguimientoRequestModel {
    registro: number;
    ano: number;
    constructor(data: any) {
      this.registro = data.registro || 0;
      this.ano = data.ano || 0;
    }
 }