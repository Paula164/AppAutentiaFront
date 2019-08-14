import { Teacher } from './Teacher';

export class Course {
    idCourse: number;
    title: string;
    level: string;
    numberOfHours: number;
    active: boolean;
    coursePhoto: string;
    teacher: Teacher;
}