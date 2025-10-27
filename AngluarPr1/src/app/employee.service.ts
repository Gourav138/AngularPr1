import { Employee } from './employee';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private httpclient:HttpClient) {

   }
   GetEmployee():Observable<any>{
    return  this.httpclient.get<any>("https://localhost:7123/api/Employee");
   }
   saveEmployee(employee:Employee):Observable<any>
   {
    return this.httpclient.post<any>("https://localhost:7123/api/Employee",employee)

   }
   updateEmployee(employee:Employee):Observable<any>{
    return this.httpclient.put<any>("https://localhost:7123/api/Employee",employee);
   }
   deleteEmployee(id:number):Observable<any>{
    return this.httpclient.delete<any>("https://localhost:7123/api/Employee"+id);
   }
}
