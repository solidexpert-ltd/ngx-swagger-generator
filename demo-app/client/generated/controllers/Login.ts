/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface LoginParams {
  loginDto?: object;
}

@Injectable()
export class LoginService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/Login/login */
  login(params: LoginParams): Observable<void> {
    const bodyParams = {
      loginDto: params.loginDto,
    };

    return this.http.post<void>(`/api-base-path/login`, bodyParams || {});
  }
  login_(loginDto?: object): Observable<void> {
    return this.login({loginDto});
  }

}
