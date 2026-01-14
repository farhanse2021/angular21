import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-variables',
  imports: [],
  templateUrl: './variables.html',
  styleUrl: './variables.css',
})
export class Variables {
//var empName="John";
empName: string = "John";
deptName = "HR";

empId : number = 14;
isActive : boolean = false;
dated : Date = new Date();

// string | number | boolean | date 

deptList : string[] = ["HR","IT"];

empObj = {
  name : "john",
  email: "john@mail.com"
}

empList = [
  {name: 'john', email: 'john@mail.com'},
  {name: 'edward', email: 'edward@mail.com'},
]

constructor()
{
  this.deptName="IT";
}
}
