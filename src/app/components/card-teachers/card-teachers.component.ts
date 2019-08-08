import { Component, OnInit, Input } from '@angular/core';
import { Teacher } from 'src/app/models/Teacher';

@Component({
  selector: 'app-card-teachers',
  templateUrl: './card-teachers.component.html',
  styleUrls: ['./card-teachers.component.scss']
})
export class CardTeachersComponent implements OnInit {

  constructor() { }

  @Input()
  teacher: Teacher;

  ngOnInit() {
  }

}
