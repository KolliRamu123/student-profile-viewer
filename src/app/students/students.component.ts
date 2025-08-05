import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.scss']
})
export class StudentsComponent {
  constructor(private route:Router){
    
  }
  toopenstudent1(){
    this.route.navigate(['/student-1']);
  }
   toopenstudent2(){
    this.route.navigate(['/student-2']);
  }
   toopenstudent3(){
    this.route.navigate(['/student-3']);
  }
  goBack() {
    this.route.navigate(['']);
  }

}
