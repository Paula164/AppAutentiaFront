import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef, MatInputModule, MatDialogModule} from '@angular/material';
import {Subscription} from 'rxjs';
import { Teacher } from 'src/app/models/Teacher';
import { Course } from 'src/app/models/Course';
import { TeacherService } from 'src/app/services/teacher-service/teacher.service';
import { CourseService } from 'src/app/services/course-service/course.service';

@Component({
  templateUrl: './popup-course.component.html',
  styleUrls: ['./popup-course.component.scss']
})
export class PopupCourseComponent implements OnInit {

  hoursArray: Array<number>;
  teachers: Teacher[];

  sub: Subscription;
  course: Course;
  levels: string[] =[];

  constructor(private courseService: CourseService, private teacherService: TeacherService, private dialogRef: MatDialogRef<PopupCourseComponent>) { }

  ngOnInit(): void {
    this.initLevels();
    this.initDefaultCourse();
    this.initTeachers();
  }

  initTeachers() {
    this.teacherService.getTeachers().subscribe((teacher: Teacher[]) => {
      this.teachers = teacher;
    });
  }

  initLevels() {
    this.courseService.getLevels().subscribe((level: string[]) => {
      this.levels = level;
    });
  }

  closeWithoutSave() {
    this.dialogRef.close();
  }

  private initDefaultCourse() {
    this.course = new Course();
    this.course.teacher = new Teacher();
    this.course.numberOfHours = 5;
    this.course.level = "0";
    this.course.active = true;
  }
}
