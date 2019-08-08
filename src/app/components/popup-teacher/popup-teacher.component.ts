import { Component, OnInit } from '@angular/core';
import { TeacherService } from 'src/app/services/teacher-service/teacher.service';
import { MatDialogRef, MatDialogModule } from '@angular/material';
import { Teacher } from 'src/app/models/Teacher';

@Component({
  selector: 'app-popup-teacher',
  templateUrl: './popup-teacher.component.html',
  styleUrls: ['./popup-teacher.component.scss']
})
export class PopupTeacherComponent implements OnInit {

  private LOG_TAG: 'POPUP_COURSE_COMPONENT: ';
  
  teacher: Teacher;

  constructor(private teacherService: TeacherService, private dialogRef: MatDialogRef<PopupTeacherComponent>) { }

  ngOnInit() {
    this.initDefaultTeacher();
  }

  closeWithoutSave() {
    console.log(this.LOG_TAG + 'Closed without save');
    this.dialogRef.close();
  }

  private initDefaultTeacher() {
    this.teacher = new Teacher();
  }

}

