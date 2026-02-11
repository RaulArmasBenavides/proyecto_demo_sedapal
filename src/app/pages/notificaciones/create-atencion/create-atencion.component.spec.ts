import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAtencionComponent } from './create-atencion.component';

describe('CreateAtencionComponent', () => {
  let component: CreateAtencionComponent;
  let fixture: ComponentFixture<CreateAtencionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateAtencionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateAtencionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
