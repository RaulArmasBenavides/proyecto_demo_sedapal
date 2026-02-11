import { InicioModule } from './inicio.module';

describe('NotificacionesModule', () => {
  let notificacionesModule: InicioModule;

  beforeEach(() => {
    notificacionesModule = new InicioModule();
  });

  it('should create an instance', () => {
    expect(notificacionesModule).toBeTruthy();
  });
});
