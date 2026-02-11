export class  ArbitrajeRequestModel {
  numExpedienteLaboral: number;
    contratista: string;
    // solicitante: string;
    fechaSolicitudDesde: Date;
    fechaSolicitudHasta: Date;
    nroContrato: number;
    estado: string;
    // estado: string;
    // arbitraje:string;
    constructor(data: any) {
      this.numExpedienteLaboral = data.numExpedienteLaboral || "";
      this.contratista = data.contratista || "";
      // this.solicitante = data.solicitante || "";
      // this.estado = data.estado  || "";
      this.fechaSolicitudDesde = data.fechaSolicitudDesde  || "";
      this.fechaSolicitudHasta = data.fechaSolicitudHasta || "";
      this.fechaSolicitudHasta = data.fechaSolicitudHasta || "";
      this.nroContrato = data.nroContrato || "";
      this.estado = data.estado || "";
    }
 }
