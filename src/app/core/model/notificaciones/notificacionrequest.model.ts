export class  NotificacionRequestModel {
    NumeroNotificacion: number;
    Remitente: string;
    FechaRecepcionDesde: string;
    FechaRecepcionHasta: string;
    Estado: string;

    constructor(data: any) {
      this.NumeroNotificacion = data.NumeroNotificacion || "";
      this.Remitente = data.Remitente || "";
      this.Estado = data.Estado  || "";
      this.FechaRecepcionDesde = data.FechaRecepcionDesde  || "";
      this.FechaRecepcionHasta = data.FechaRecepcionHasta || "";
    }
 }