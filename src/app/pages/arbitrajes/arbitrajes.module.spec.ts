import { ArbitrajesModule } from './arbitrajes.module';

describe('ArbitrajesModule', () => {
  let arbitrajesModule: ArbitrajesModule;

  beforeEach(() => {
    arbitrajesModule = new ArbitrajesModule();
  });

  it('should create an instance', () => {
    expect(arbitrajesModule).toBeTruthy();
  });
});
