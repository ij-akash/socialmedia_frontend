import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface User {
  id: string;
  name: string;
  dob: Date;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiuRL = 'http://localhost:8080/getalluser';

  constructor(private http: HttpClient){}

  getAllUser(): Observable<User[]>{
    return this.http.get<User[]>(this.apiuRL);
  }
  
}
