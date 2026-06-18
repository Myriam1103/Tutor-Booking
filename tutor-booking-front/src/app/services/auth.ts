import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/auth';

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, {
      email,
      password,
    });
  }

  register(
    firstname: string,
    lastname: string,
    email: string,
    password: string,
    role: string,
  ): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, {
      firstname,
      lastname,
      email,
      password,
      role,
    });
  }
}