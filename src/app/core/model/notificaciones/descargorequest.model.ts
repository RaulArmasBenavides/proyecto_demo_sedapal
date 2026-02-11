export class  DescargoRequestModel {
    idSeguimiento: number;
    constructor(data: any) {
      this.idSeguimiento = data.idSeguimiento || 0;
    }
 }