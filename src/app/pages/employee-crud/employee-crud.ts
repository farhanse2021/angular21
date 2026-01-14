import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-crud',
  imports: [FormsModule],
  templateUrl: './employee-crud.html',
  styleUrl: './employee-crud.css',
})
export class EmployeeCrud implements OnInit {
empObje: Employee= new Employee();
http=inject(HttpClient);
//empList: Employee[]= [];
empList=signal<Employee[]>([]);
ngOnInit()
{
   this.getAllEmployees();
}
onEditEmployee(obj: Employee)
{
  const strEmp=JSON.stringify(obj);
  const empObj=JSON.parse(strEmp);

this.empObje=empObj;
}
getAllEmployees()
{
this.http.get("https://68397a596561b8d882b08dd5.mockapi.io/api/v1/employee").subscribe(
{
  next:(res : any) => {
   this.empList.set(res);
  }
}
)
}
onSaveEmployee()
{
  debugger;
  this.http.post(" https://68397a596561b8d882b08dd5.mockapi.io/api/v1/employee",this.empObje).subscribe(
    {
    next:(result: any) => 
    {
      debugger;
    }
    }
  )
}

onUpdateEmployee()
{
  this.http.put(" https://68397a596561b8d882b08dd5.mockapi.io/api/v1/employee/"+this.empObje.id,this.empObje).subscribe(
    {
    next:(result: any) => 
    {
      this.getAllEmployees();
    }
    }
  )
}

onDeleteEmployee(id: number)
{
  const bConfirm=confirm("Are you sure you want to delete this record?");
  if(bConfirm)
  {
  this.http.delete(" https://68397a596561b8d882b08dd5.mockapi.io/api/v1/employee/"+id).subscribe(
    {
    next:(result: any) => 
    {
      this.getAllEmployees();
    }
    }
  )
  }

}

}


class Employee{
id: number;
name: string;
department: string;

constructor()
{
  this.id=0;
  this.name="";
  this.department="";
}
}