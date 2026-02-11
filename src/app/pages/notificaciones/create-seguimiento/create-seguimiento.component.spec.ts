import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSeguimientoComponent } from './create-seguimiento.component';

describe('CreateSeguimientoComponent', () => {
  let component: CreateSeguimientoComponent;
  let fixture: ComponentFixture<CreateSeguimientoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateSeguimientoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateSeguimientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
