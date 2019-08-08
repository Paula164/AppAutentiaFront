import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Course } from 'src/app/models/Course';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  urlCourses = "http://localhost:8080/courses";

  constructor(private http: HttpClient) { }
  
  getLevels() {
    return this.http.get('http://localhost:8080/levels');
    console.log();
  }

  getCourses() {
    return this.http.get('http://localhost:8080/courses');
  }

  getCourse(id: number) {
    const url = this.urlCourses +"/"+id;
    return this.http.get(url);
  }

  addCourse(course: Course): Observable<Course> {
    const url = this.urlCourses;
    return this.http.post<Course>(url, course);
  }

  delete(id: number) {
    const url = this.urlCourses +"/"+id;
    return this.http.delete(url);
  }
  
}