export class  ConciliacionRequestModel {
    nroConciliacion: number;
    solicitante: string;
    fechaIngresoDesde: string;
    fechaIngresoHasta: string;
    estado: string;
    arbitraje:string;

    constructor(data: any) {
      this.nroConciliacion = data.nroConciliacion || "";
      this.solicitante = data.solicitante || "";
      this.estado = data.estado  || "";
      this.fechaIngresoDesde = data.fechaIngresoDesde  || "";
      this.fechaIngresoHasta = data.fechaIngresoHasta || "";
      this.arbitraje = data.arbitraje || "";
    }
 }