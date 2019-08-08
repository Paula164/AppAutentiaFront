import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupTeacherComponent } from './popup-teacher.component';

describe('PopupTeacherComponent', () => {
  let component: PopupTeacherComponent;
  let fixture: ComponentFixture<PopupTeacherComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PopupTeacherComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PopupTeacherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
