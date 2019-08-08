import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Course } from 'src/app/models/Course';

@Component({
  selector: 'app-detail-card',
  templateUrl: './detail-card.component.html',
  styleUrls: ['./detail-card.component.scss']
})
export class DetailCardComponent implements OnInit {

  constructor() { }

  @Input()
  course: Course;

  @Output()
  clickEvent: EventEmitter<number> = new EventEmitter();

  ngOnInit() {
  }

  clickHandler() {
    this.clickEvent.emit(this.course.idCourse);
  }

}