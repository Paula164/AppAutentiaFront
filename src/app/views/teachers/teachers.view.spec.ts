import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TeachersView } from './teachers.view';

describe('TeachersView', () => {
  let component: TeachersView;
  let fixture: ComponentFixture<TeachersView>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TeachersView ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TeachersView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
