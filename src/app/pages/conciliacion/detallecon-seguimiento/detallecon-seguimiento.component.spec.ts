import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleconSeguimientoComponent } from './detallecon-seguimiento.component';

describe('DetalleconSeguimientoComponent', () => {
  let component: DetalleconSeguimientoComponent;
  let fixture: ComponentFixture<DetalleconSeguimientoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetalleconSeguimientoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleconSeguimientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
