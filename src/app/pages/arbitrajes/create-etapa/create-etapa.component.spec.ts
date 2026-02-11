import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEtapaComponent } from './create-etapa.component';

describe('CreateEtapaComponent', () => {
  let component: CreateEtapaComponent;
  let fixture: ComponentFixture<CreateEtapaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateEtapaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateEtapaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
