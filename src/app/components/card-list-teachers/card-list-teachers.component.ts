import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';
import { Teacher } from 'src/app/models/Teacher';

@Component({
  selector: 'app-card-list-teachers',
  templateUrl: './card-list-teachers.component.html',
  styleUrls: ['./card-list-teachers.component.scss']
})
export class CardListTeachersComponent implements OnInit {

  constructor() { }

  @Input()
  teachers: Teacher[] = [];

  ngOnInit() {}

}