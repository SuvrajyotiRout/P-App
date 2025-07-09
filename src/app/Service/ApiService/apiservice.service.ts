import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ApiserviceService {

  private BASE_URL = "http://localhost:2223/application"
  constructor(private http: HttpClient) { }

  GetMenu(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/`)
  }
  FilterProductByType(producttype: string): Observable<any> {
    const params = new HttpParams().set('producttype', producttype);
    return this.http.post(`${this.BASE_URL}/filter`, null, { params })
  }
  SearchProductByname(productname: string): Observable<any> {
    const params = new HttpParams().set('productname', productname);
    return this.http.post(`${this.BASE_URL}/filter`, null, { params })
  }
}
