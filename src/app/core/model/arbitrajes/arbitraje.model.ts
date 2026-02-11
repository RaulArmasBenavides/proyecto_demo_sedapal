export interface Arbitraje  {
    id: number;
    registro: string;
    anio: number;
    nroExpedienteArbitral: number;
    centroArbitraje: string;
    contingencia: string;
    nroContrato: string;
    fechaIngresoSolicitud: Date;
    nroConciliacion: number;
    tipoArbitraje: string;
    nroProcesoSeleccion: number;
    adjunto?: any;
    estado: string;
  }
