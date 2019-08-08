import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CardListTeachersComponent } from './card-list-teachers.component';

describe('CardListTeachersComponent', () => {
  let component: CardListTeachersComponent;
  let fixture: ComponentFixture<CardListTeachersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CardListTeachersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CardListTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
