import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAudienciaComponent } from './create-audiencia.component';

describe('CreateAudienciaComponent', () => {
  let component: CreateAudienciaComponent;
  let fixture: ComponentFixture<CreateAudienciaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateAudienciaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateAudienciaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
