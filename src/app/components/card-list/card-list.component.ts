import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Course } from 'src/app/models/Course';

@Component({
  selector: 'app-card-list',
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss']
})
export class CardListComponent implements OnInit {

  constructor() { }

  @Input()
  courses: Course[] = [];
  course: Course;

  @Output()
  clickEvent: EventEmitter<number> = new EventEmitter();


  ngOnInit() {}

  delete(id: number){
    this.clickEvent.emit(id);
  }

}
