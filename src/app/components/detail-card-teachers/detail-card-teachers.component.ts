import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Teacher } from 'src/app/models/Teacher';

@Component({
  selector: 'app-detail-card-teachers',
  templateUrl: './detail-card-teachers.component.html',
  styleUrls: ['./detail-card-teachers.component.scss']
})
export class DetailCardTeachersComponent implements OnInit {

  constructor() { }

  @Input()
  teacher: Teacher;

  ngOnInit() {
  }

}