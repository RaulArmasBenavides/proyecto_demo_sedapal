import { ConciliacionModule } from './conciliacion.module';

describe('ConciliacionModule', () => {
  let conciliacionModule: ConciliacionModule;

  beforeEach(() => {
    conciliacionModule = new ConciliacionModule();
  });

  it('should create an instance', () => {
    expect(conciliacionModule).toBeTruthy();
  });
});
