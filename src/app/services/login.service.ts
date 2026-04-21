import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private apiKey = '95e612b1f315463a44e379f9038653ea';
  private apiUr = 'https://api.themoviedb.org/3';
  private isLogged: boolean = false;



  constructor(private http: HttpClient) { }
  getRequestToken(): Observable<any> {
    const url = `${this.apiUr}/authentication/token/new`;
    const params = new HttpParams().set('api_key', this.apiKey);
    return this.http.get(url, { params });
  }

  login(username: string, password: string, requestToken: string): Observable<any> {
    const url = `${this.apiUr}/authentication/token/validate_with_login`;
    const params = new HttpParams().set('api_key', this.apiKey);
    const body = {
      username: username,
      password: password,
      request_token: requestToken
    };

    return this.http.post(url, body,{params});
  }

  setLoginStatus(status: boolean): void {
    this.isLogged = status;
  }

  getLoginStatus(): boolean {
    return this.isLogged;
  }
}
