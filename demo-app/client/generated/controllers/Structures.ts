/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

import * as __model from '../model';

export interface ArrayParams {
  id: number;
  arraySection: __model.ArrayStructure;
}

export interface MapParams {
  mapSection: __model.MapSection;
}

@Injectable()
export class StructuresService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/Structures/array */
  array(params: ArrayParams): Observable<void> {
    const queryParamBase = {
      id: params.id,
    };

    let queryParams = new HttpParams();
    Object.entries(queryParamBase).forEach(([key, value]: [string, any]) => {
      if (value !== undefined) {
        if (typeof value === 'string') queryParams = queryParams.set(key, value);
        else if (Array.isArray(value)) value.forEach(v => queryParams = queryParams.append(key, v));
        else queryParams = queryParams.set(key, JSON.stringify(value));
      }
    });

    const bodyParams = params.arraySection;

    return this.http.post<void>(`/api-base-path/structures/array`, bodyParams || {}, {params: queryParams});
  }

  /** http://localhost/swagger/swagger-ui.html#!/Structures/map */
  map(params: MapParams): Observable<void> {
    const bodyParams = params.mapSection;

    return this.http.post<void>(`/api-base-path/structures/map`, bodyParams || {});
  }
  map_(mapSection: __model.MapSection): Observable<void> {
    return this.map({mapSection});
  }

}
