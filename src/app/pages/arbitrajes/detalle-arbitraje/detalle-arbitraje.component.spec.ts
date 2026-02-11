import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleArbitrajeComponent } from './detalle-arbitraje.component';

describe('DetalleArbitrajeComponent', () => {
  let component: DetalleArbitrajeComponent;
  let fixture: ComponentFixture<DetalleArbitrajeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetalleArbitrajeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleArbitrajeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
