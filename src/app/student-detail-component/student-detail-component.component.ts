import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface Student{
  name:string;
  age:number;
  course:string;
  likes:number;
}

@Component({
  selector: 'app-student-detail-component',
  templateUrl: './student-detail-component.component.html',
  styleUrls: ['./student-detail-component.component.scss']
})

export class StudentDetailComponentComponent {


 
 student1=   {name:'Ramu',age:24,course:'java',likes:0};
 student2=   {name:'Malli',age:23,course:'java',likes:0};
  student3={name:'Naresh',age:27,course:'java',likes:0};

likeStudent() {
  if (this.getstudent1()) {
    this.student1.likes++;
  } else if (this.getstudent2()) {
    this.student2.likes++;
  } else if (this.getstudent3()) {
    this.student3.likes++;
  }
}

  constructor(private route:Router){

  }
   goBack() {
    this.route.navigate(['/student']);
  }

  getstudent1():boolean{
    return this.route.url.startsWith('/student-1');
  }
  getstudent2():boolean{
    return this.route.url.startsWith('/student-2');
  }
  getstudent3():boolean{
    return this.route.url.startsWith('/student-3');
  }




  
 

  
  




  }

  



  


