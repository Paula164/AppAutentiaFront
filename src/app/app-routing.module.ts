import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CoursesView } from './views/courses/courses.view';
import { TeachersView } from './views/teachers/teachers.view';
import { HomeView } from './views/home/home.view';


const routes: Routes = [
  { path: 'home', component: HomeView },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'courses', component: CoursesView },
  { path: 'teachers', component: TeachersView },
  { path: 'courses/:idCourse', component: CoursesView }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
