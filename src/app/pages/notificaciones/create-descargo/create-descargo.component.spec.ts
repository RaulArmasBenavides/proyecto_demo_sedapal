import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDescargoComponent } from './create-descargo.component';

describe('CreateDescargoComponent', () => {
  let component: CreateDescargoComponent;
  let fixture: ComponentFixture<CreateDescargoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateDescargoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateDescargoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
