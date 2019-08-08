import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Teacher } from 'src/app/models/Teacher';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {

  urlCourses = "http://localhost:8080/teachers";

  constructor(private http: HttpClient) { }

  getTeachers() {
    return this.http.get('http://localhost:8080/teachers');
  }

  getTeacher(id: number) {
    return this.http.get('http://localhost:8080/teachers/{id}');
  }

  addTeacher(teacher: Teacher): Observable<Teacher> {
    const url = this.urlCourses;
    return this.http.post<Teacher>(url, teacher);
  }
  
}