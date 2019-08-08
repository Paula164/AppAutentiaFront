import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Course } from 'src/app/models/Course';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {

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
