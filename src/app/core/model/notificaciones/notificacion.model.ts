export interface Notificacion  {
    id: number;
    registro: string;
    anio: number;
    numeroDeNotificacion: string;
    remitente: string;
    fechaDeRecepcion: Date;
    fechaDeNotificacion: Date;
    ccseOrigen: string;
    monto: number;
    tipologiaDeInfraccion: string;
    estado?: string;
  }
