/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface RegistrationParams {
  registrationType?: string;
  email?: string;
  password1?: string;
  password2?: string;
  selfRefParam?: object;
}

@Injectable()
export class RegistrationService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/Registration/registration */
  registration(params: RegistrationParams): Observable<void> {
    const pathParams = {
      registrationType: params.registrationType,
    };
    const bodyParams = {
      email: params.email,
      password1: params.password1,
      password2: params.password2,
      selfRefParam: params.selfRefParam,
    };

    return this.http.post<void>(`/api-base-path/registration/${pathParams.registrationType}`, bodyParams || {});
  }
}
