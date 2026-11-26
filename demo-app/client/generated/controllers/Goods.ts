/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface GetGoodsListParams {
  filter?: string;
}

@Injectable()
export class GoodsService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/Goods/getGoodsList */
  getGoodsList(params: GetGoodsListParams): Observable<void> {
    const queryParamBase = {
      filter: params.filter,
    };

    let queryParams = new HttpParams();
    Object.entries(queryParamBase).forEach(([key, value]: [string, any]) => {
      if (value !== undefined) {
        if (typeof value === 'string') queryParams = queryParams.set(key, value);
        else if (Array.isArray(value)) value.forEach(v => queryParams = queryParams.append(key, v));
        else queryParams = queryParams.set(key, JSON.stringify(value));
      }
    });

    return this.http.get<void>(`/api-base-path/goods/get-goods-list/`, {params: queryParams});
  }
  getGoodsList_(filter?: string): Observable<void> {
    return this.getGoodsList({filter});
  }

}
