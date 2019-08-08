import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CardTeachersComponent } from './card-teachers.component';

describe('CardTeachersComponent', () => {
  let component: CardTeachersComponent;
  let fixture: ComponentFixture<CardTeachersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CardTeachersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CardTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
