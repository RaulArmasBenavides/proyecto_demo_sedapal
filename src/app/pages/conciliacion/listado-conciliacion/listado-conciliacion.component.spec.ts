import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoConciliacionComponent } from './listado-conciliacion.component';

describe('ListadoConciliacionComponent', () => {
  let component: ListadoConciliacionComponent;
  let fixture: ComponentFixture<ListadoConciliacionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListadoConciliacionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListadoConciliacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
