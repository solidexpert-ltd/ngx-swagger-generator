/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

@Injectable()
export class LogoutService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/Logout/logout */
  logout(): Observable<void> {
    return this.http.post<void>(`/api-base-path/logout`, {});
  }
}
