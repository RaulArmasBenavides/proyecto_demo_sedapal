import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateArbitrajeComponent } from './create-arbitraje.component';

describe('CreateArbitrajeComponent', () => {
  let component: CreateArbitrajeComponent;
  let fixture: ComponentFixture<CreateArbitrajeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateArbitrajeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateArbitrajeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
