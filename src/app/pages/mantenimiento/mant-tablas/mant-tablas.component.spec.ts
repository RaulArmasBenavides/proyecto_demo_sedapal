import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MantTablasComponent } from './mant-tablas.component';

describe('MantTablasComponent', () => {
  let component: MantTablasComponent;
  let fixture: ComponentFixture<MantTablasComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MantTablasComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MantTablasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
