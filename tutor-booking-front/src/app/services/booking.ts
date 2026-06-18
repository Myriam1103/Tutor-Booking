import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Booking 
{
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/bookings';

  getAll(): Observable<any> 
  {
    return this.http.get(this.apiUrl);
  }
  create(payload: any): Observable<any> 
  {
    return this.http.post(this.apiUrl, payload);
  }

  delete(id: string): Observable<any> 
  {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  update(id: string, payload: any): Observable<any> 
  {
    return this.http.patch(`${this.apiUrl}/${id}`, payload);
  }

}