import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleSesionesComponent } from './detalle-sesiones.component';

describe('DetalleSesionesComponent', () => {
  let component: DetalleSesionesComponent;
  let fixture: ComponentFixture<DetalleSesionesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetalleSesionesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleSesionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
