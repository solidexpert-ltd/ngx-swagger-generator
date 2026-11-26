/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface OrderParams {
  orderDto?: {
    id?: number;
    name?: string;
  }
  ;
  producer?: string;
}

export interface PutOrderParams {
  orderId?: string;
  producer?: string;
  model?: string;
  customerName?: string;
}

export interface PatchOrderParams {
  orderId?: string;
  model?: string;
}

export interface DeleteORDERParams {
  orderId?: string;
}

@Injectable()
export class OrderService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/Order/order */
  order(params: OrderParams): Observable<void> {
    const bodyParams = params.orderDto;

    const queryParamBase = {
      producer: params.producer,
    };

    let queryParams = new HttpParams();
    Object.entries(queryParamBase).forEach(([key, value]: [string, any]) => {
      if (value !== undefined) {
        if (typeof value === 'string') queryParams = queryParams.set(key, value);
        else if (Array.isArray(value)) value.forEach(v => queryParams = queryParams.append(key, v));
        else queryParams = queryParams.set(key, JSON.stringify(value));
      }
    });

    return this.http.post<void>(`/api-base-path/order`, bodyParams || {}, {params: queryParams});
  }

  /** http://localhost/swagger/swagger-ui.html#!/Order/putOrder */
  putOrder(params: PutOrderParams): Observable<void> {
    const pathParams = {
      orderId: params.orderId,
    };
    const bodyParams = {
      producer: params.producer,
      model: params.model,
      customerName: params.customerName,
    };

    return this.http.put<void>(`/api-base-path/order/${pathParams.orderId}`, bodyParams || {});
  }

  /** http://localhost/swagger/swagger-ui.html#!/Order/patchOrder */
  patchOrder(params: PatchOrderParams): Observable<void> {
    const pathParams = {
      orderId: params.orderId,
    };
    const bodyParams = {
      model: params.model,
    };

    return this.http.patch<void>(`/api-base-path/order/${pathParams.orderId}`, bodyParams || {});
  }

  /** http://localhost/swagger/swagger-ui.html#!/Order/deleteORDER */
  deleteORDER(params: DeleteORDERParams): Observable<void> {
    const pathParams = {
      orderId: params.orderId,
    };
    return this.http.delete<void>(`/api-base-path/order/${pathParams.orderId}`);
  }
  deleteORDER_(orderId?: string): Observable<void> {
    return this.deleteORDER({orderId});
  }

}
