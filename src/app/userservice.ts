import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private baseUrl = "http://localhost:8080/api/user";

  constructor(private http: HttpClient) {}

  register(user: any): Observable<any> {
    return this.http.post(this.baseUrl + "/register", user);
  }

  login(username: string, password: string): Observable<any> {
    const body = { username: username, password: password };
    return this.http.post(this.baseUrl + "/login", body);
  }
}
  

