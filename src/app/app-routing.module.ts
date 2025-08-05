import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { StudentsComponent } from './students/students.component';
import { StudentDetailComponentComponent } from './student-detail-component/student-detail-component.component';
import { AboutComponent } from './about/about.component';

const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'student',component:StudentsComponent},
  {path:'student-1',component:StudentDetailComponentComponent},
  {path:'student-2',component:StudentDetailComponentComponent},
  {path:'student-3',component:StudentDetailComponentComponent},
  {path:'about',component:AboutComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
