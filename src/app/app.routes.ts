import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent:()=>import("./pages/home/home.component").then(m => m.HomeComponent),
  },

  {
    path: "activities-table",
    loadComponent:()=>import("./components/activities-table/activities-table.component").then(m => m.ActivitiesTableComponent),
  },

  {
    path: "calendar",
    loadComponent:()=>import("./components/calendar/calendar.component").then(m => m.CalendarComponent),
  },

  {
    path: "instructors-table",
    loadComponent:()=>import("./components/instructors-table/instructors-table.component").then(m => m.InstructorsTableComponent),
  },

];
