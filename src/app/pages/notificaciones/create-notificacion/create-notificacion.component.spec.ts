import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateNotificacionComponent } from './create-notificacion.component';

describe('CreateNotificacionComponent', () => {
  let component: CreateNotificacionComponent;
  let fixture: ComponentFixture<CreateNotificacionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateNotificacionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateNotificacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
