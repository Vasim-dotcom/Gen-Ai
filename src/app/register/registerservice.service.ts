import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegisterserviceService {

  private baseUrl = 'http://localhost:8080/api/auth'; // ✅ Update to your backend base URL

  constructor(private http: HttpClient) {}

  // ✅ Register new user
  registerUser(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  // ✅ Login user
  loginUser(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials);
  }

  // ✅ Save JWT token to localStorage
  saveToken(token: string): void {
    localStorage.setItem('jwtToken', token);
  }

  // ✅ Get JWT token
  getToken(): string | null {
    return localStorage.getItem('jwtToken');
  }

  // ✅ Logout user
  logout(): void {
    localStorage.removeItem('jwtToken');
  }

  // ✅ Example: Get user profile using JWT
  getUserProfile(): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`${this.baseUrl}/profile`, { headers });
  }
}
