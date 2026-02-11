import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleAudienciaComponent } from './detalle-audiencia.component';

describe('DetalleAudienciaComponent', () => {
  let component: DetalleAudienciaComponent;
  let fixture: ComponentFixture<DetalleAudienciaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetalleAudienciaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleAudienciaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
