export class  ActaRequestModel {
    registro: number;
    ano: number;
    constructor(data: any) {
      this.registro = data.registro || 0;
      this.ano = data.ano || 0;
    }
 }