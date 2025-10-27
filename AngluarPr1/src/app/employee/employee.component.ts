import { Employee } from '../employee';
import { EmployeeService } from './../employee.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-employee',
  standalone: false,
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss'
})
export class EmployeeComponent {
  EmployeeList:Employee[]=[];
  newEmployee:Employee=new Employee();
  editEmployee:Employee=new Employee();


  constructor(private EmployeeService:EmployeeService){
    
  }
  getALl(){
    this.EmployeeService.GetEmployee().subscribe(
      (response)=>{
        this.EmployeeList=response;
        // console.log(response);
      },
     (error)=>{
      console.log('unable to load api');
     }
      
      
    )

    
  }
  SaveClick(){
    this.EmployeeService.saveEmployee(this.newEmployee).subscribe((response)=>{
      this.getALl();
      this.newEmployee.name="";
      this.newEmployee.address="";
      this.newEmployee.salary=0;
      alert('data Saved');
    },
    (error)=>{

    }
  )
  }
  EditClick(data:any){
    this.editEmployee=data;

  }
  UpdateClick(){
    this.EmployeeService.updateEmployee(this.editEmployee).subscribe((response)=>{
      this.getALl();
      alert('data updated');
    },
    (error)=>{
      alert('update not successfull');
    }
  )
  }
  DeleteClick(id:number){
    let ans=window.confirm('want to delete data');
    if(!ans) return;
    this.EmployeeService.deleteEmployee(id).subscribe((response)=>{
      this.getALl();
      alert('data deleted')
    },(error)=>{
      alert('fail to delete data');
    }) 
  }


  ngOnInit(){
    this.getALl();
  }

}
