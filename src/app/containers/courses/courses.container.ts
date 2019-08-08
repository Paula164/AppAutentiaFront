import { Component, OnInit } from '@angular/core';
import { Course } from 'src/app/models/Course';
import { CourseService } from 'src/app/services/course-service/course.service';
import { ActivatedRoute } from '@angular/router';
import {Subscription} from 'rxjs';
import {MatDialog, MatDialogConfig} from '@angular/material';
import { PopupCourseComponent } from 'src/app/components/popup-course/popup-course.component';

@Component({
  selector: 'app-courses-container',
  templateUrl: './courses.container.html',
  styleUrls: ['./courses.container.scss']
})
export class CoursesContainer implements OnInit {

  courses: Course[] = [];
  pages: Array<number>;

  sub: Subscription;

  constructor(private courseService: CourseService,private route: ActivatedRoute, private dialog: MatDialog) { }

  ngOnInit() {
    let id;
    this.route.paramMap.subscribe(params => {
      id = params.get("idCourse");
    })
    if(id){
      this.getCourse(id);
    } else {
      this.getCourses();
    }
  }

  getCourses(){
    this.courseService.getCourses().subscribe((course: Course[]) => {
      this.courses = course;
    });
  }

  getCourse(id: number){
    this.courseService.getCourse(id).subscribe((course: Course) => {
      this.courses.push(course);
    });
  }

  deleteCourse(id: number) {
    this.courseService.delete(id).subscribe((data) => {
      this.getCourses();
    });
    
  }

  addCourse(course: Course){
    this.courseService.addCourse(course).subscribe((data) => {
      this.getCourses();
    });
    
  }

  openDialog() {
    const dialogConfig = new MatDialogConfig();

    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;

    const dialogRef = this.dialog.open(PopupCourseComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(
      data => { this.addCourse(data); });
  }

}
