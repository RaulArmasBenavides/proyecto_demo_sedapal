export interface DetalleNotificacion  {
    nro: number;
    nroPAS: string;
    procedimiento:string;
    fechaPAS: Date;
    fechaRecepcion:Date;
    fechaVencimiento:Date;
    estado: string;
    codPlazo: string;
  }