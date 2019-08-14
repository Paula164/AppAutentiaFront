import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import 'hammerjs';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoursesView } from './views/courses/courses.view';
import { TeachersView } from './views/teachers/teachers.view';
import { HttpClientModule } from '@angular/common/http';
import { CardComponent } from './components/card/card.component';
import { CardListComponent } from './components/card-list/card-list.component';
import { DetailCardComponent } from './components/detail-card/detail-card.component';
import { CoursesContainer } from './containers/courses/courses.container';
import { TeachersContainer } from './containers/teachers/teachers.container';
import { DetailCardTeachersComponent } from './components/detail-card-teachers/detail-card-teachers.component';
import { CardTeachersComponent } from './components/card-teachers/card-teachers.component';
import { CardListTeachersComponent } from './components/card-list-teachers/card-list-teachers.component';
import { PopupCourseComponent } from './components/popup-course/popup-course.component';

import {MatDialogModule, MatMenuModule, MatSelectModule, MatInputModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {FormsModule} from '@angular/forms';
import { PopupTeacherComponent } from './components/popup-teacher/popup-teacher.component';
import { MenuContainer } from './containers/menu/menu.container';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { HomeView } from './views/home/home.view';
import {MatFormFieldModule} from '@angular/material/form-field';

import { MatIconModule } from "@angular/material/icon";



@NgModule({
  declarations: [
    AppComponent,
    CoursesView,
    TeachersView,
    CardComponent,
    CardTeachersComponent,
    CardListComponent,
    CardListTeachersComponent,
    DetailCardComponent,
    DetailCardTeachersComponent,
    CoursesContainer,
    TeachersContainer,
    PopupCourseComponent,
    PopupTeacherComponent,
    MenuContainer,
    HomeView
  ],
  entryComponents:[PopupCourseComponent, PopupTeacherComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    MatDialogModule,
    BrowserAnimationsModule,
    MatSelectModule,
    FormsModule,
    MatMenuModule,
    MatToolbarModule,
    MatSlideToggleModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
