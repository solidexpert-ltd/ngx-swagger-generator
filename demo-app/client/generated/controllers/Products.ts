/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface ProductsParams {
  stringField?: string;
  /** format: int32 */
  int32Field?: number;
  BooleanField?: boolean;
  /** format: int64 */
  longField?: number;
  /** format: float */
  floatField?: number;
  /** format: double */
  doubleField?: number;
  /** format: date */
  dateField?: string;
  /** format: date-time */
  dateTimeField?: string;
}

@Injectable()
export class ProductsService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/Products/products */
  products(params: ProductsParams): Observable<void> {
    const queryParamBase = {
      stringField: params.stringField,
      int32Field: params.int32Field,
      BooleanField: params.BooleanField,
      longField: params.longField,
      floatField: params.floatField,
      doubleField: params.doubleField,
      dateField: params.dateField,
      dateTimeField: params.dateTimeField,
    };

    let queryParams = new HttpParams();
    Object.entries(queryParamBase).forEach(([key, value]: [string, any]) => {
      if (value !== undefined) {
        if (typeof value === 'string') queryParams = queryParams.set(key, value);
        else if (Array.isArray(value)) value.forEach(v => queryParams = queryParams.append(key, v));
        else queryParams = queryParams.set(key, JSON.stringify(value));
      }
    });

    return this.http.get<void>(`/api-base-path/products`, {params: queryParams});
  }
}
