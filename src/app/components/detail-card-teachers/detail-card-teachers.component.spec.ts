import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailCardTeachersComponent } from './detail-card-teachers.component';

describe('DetailCardTeachersComponent', () => {
  let component: DetailCardTeachersComponent;
  let fixture: ComponentFixture<DetailCardTeachersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetailCardTeachersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailCardTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
