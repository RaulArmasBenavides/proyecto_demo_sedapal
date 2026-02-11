import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoNotificacionComponent } from './listado-notificacion.component';

describe('ListadoNotificacionComponent', () => {
  let component: ListadoNotificacionComponent;
  let fixture: ComponentFixture<ListadoNotificacionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListadoNotificacionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListadoNotificacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
