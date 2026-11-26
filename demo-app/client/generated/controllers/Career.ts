/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface PositionsParams {
  version: string;
  positionId: number;
}

@Injectable()
export class CareerService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/Career/positions */
  positions(params: PositionsParams): Observable<void> {
    const pathParams = {
      version: params.version,
      positionId: params.positionId,
    };
    return this.http.get<void>(`/api-base-path/career/v${pathParams.version}/positions/${pathParams.positionId}`);
  }
}
