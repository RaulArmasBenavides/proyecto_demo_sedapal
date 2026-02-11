import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleSeguimientoComponent } from './detalle-seguimiento.component';

describe('DetalleSeguimientoComponent', () => {
  let component: DetalleSeguimientoComponent;
  let fixture: ComponentFixture<DetalleSeguimientoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetalleSeguimientoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleSeguimientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
