import { Component, OnInit } from '@angular/core';
import { Teacher } from 'src/app/models/Teacher';
import { TeacherService } from 'src/app/services/teacher-service/teacher.service';
import { PopupTeacherComponent } from 'src/app/components/popup-teacher/popup-teacher.component';
import {MatDialog, MatDialogConfig} from '@angular/material';
import { ActivatedRoute } from '@angular/router';
import {Subscription} from 'rxjs';


@Component({
  selector: 'app-teachers-container',
  templateUrl: './teachers.container.html',
  styleUrls: ['./teachers.container.scss']
})
export class TeachersContainer implements OnInit {

  teachers: Teacher[] = [];
  teacher: Teacher;
  sub: Subscription;

  constructor(private teacherService: TeacherService,private route: ActivatedRoute, private dialog: MatDialog) { }


  ngOnInit() {
    this.getTeachers();
  }

  getTeachers(){
    this.teacherService.getTeachers().subscribe((teacher: Teacher[]) => {
      this.teachers = teacher;
    });
  }

  getTeacher(idTeacher: number){
    this.teacherService.getTeacher(idTeacher).subscribe((teacher: Teacher) => {this.teacher = teacher;});
    this.getTeachers();
  }

  openDialog() {
    const dialogConfig = new MatDialogConfig();

    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;

    const dialogRef = this.dialog.open(PopupTeacherComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(
      data => { this.addTeacher(data); });
  }

  private addTeacher(teacher: Teacher) {
      this.teacherService.addTeacher(teacher).subscribe((data) => {
        this.getTeachers();
      });
    }

}