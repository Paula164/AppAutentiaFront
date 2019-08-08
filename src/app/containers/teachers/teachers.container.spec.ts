import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TeachersContainer } from './teachers.container';

describe('TeachersCoTeachersContainermponent', () => {
  let component: TeachersContainer;
  let fixture: ComponentFixture<TeachersContainer>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TeachersContainer ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TeachersContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
