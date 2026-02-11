import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateConciliacionComponent } from './create-conciliacion.component';

describe('CreateConciliacionComponent', () => {
  let component: CreateConciliacionComponent;
  let fixture: ComponentFixture<CreateConciliacionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateConciliacionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateConciliacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
