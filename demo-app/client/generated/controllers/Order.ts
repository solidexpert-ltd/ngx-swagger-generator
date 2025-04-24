/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

import * as __model from '../model';

export interface CreateOrderParams {
  /** format: uuid */
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.PostOrderRequest;
}

export interface FindOrdersParams {
  /** format: uuid */
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.OrderQueryRequestFilterRequest;
}

export interface SearchOrderLinesParams {
  /** format: uuid */
  orderId: string;
  searchTerm?: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface GetOrderByIdParams {
  /** format: uuid */
  id: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface UpdateOrderParams {
  /** format: uuid */
  id: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.PutOrderRequest;
}

export interface DeleteOrderParams {
  /** format: uuid */
  id: string;
  /** format: uuid */
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

@Injectable()
export class OrderService {
  constructor(private http: HttpClient) {}

  /**
   * The method provider possibility to create a order
   * http://undefined/swagger/swagger-ui.html#!/Order/CreateOrder
   */
  CreateOrder(params: CreateOrderParams): Observable<__model.OrderViewModelSummaryItemResponse> {
    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.OrderViewModelSummaryItemResponse>(`/${pathParams.appId}/Order`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to receive a search order
   * http://undefined/swagger/swagger-ui.html#!/Order/FindOrders
   */
  FindOrders(params: FindOrdersParams): Observable<__model.OrderViewModelSummary[]> {
    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.OrderViewModelSummary[]>(`/${pathParams.appId}/Order/_find`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to receive a order by ID
   * http://undefined/swagger/swagger-ui.html#!/Order/SearchOrderLines
   */
  SearchOrderLines(params: SearchOrderLinesParams): Observable<void> {
    const pathParams = {
      orderId: params.orderId,
      appId: params.appId,
    };
    const queryParamBase = {
      searchTerm: params.searchTerm,
    };

    let queryParams = new HttpParams();
    Object.entries(queryParamBase).forEach(([key, value]: [string, any]) => {
      if (value !== undefined) {
        if (typeof value === 'string') queryParams = queryParams.set(key, value);
        else if (Array.isArray(value)) value.forEach(v => queryParams = queryParams.append(key, v));
        else queryParams = queryParams.set(key, JSON.stringify(value));
      }
    });

    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<void>(`/${pathParams.appId}/Order/${pathParams.orderId}/orderlines/search`, {params: queryParams, headers: headerParams});
  }

  /**
   * The method provider possibility to receive a order by ID
   * http://undefined/swagger/swagger-ui.html#!/Order/GetOrderById
   */
  GetOrderById(params: GetOrderByIdParams): Observable<__model.OrderViewModelDetails[]> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<__model.OrderViewModelDetails[]>(`/${pathParams.appId}/Order/${pathParams.id}`, {headers: headerParams});
  }

  /**
   * The method provider possibility to update a order
   * http://undefined/swagger/swagger-ui.html#!/Order/UpdateOrder
   */
  UpdateOrder(params: UpdateOrderParams): Observable<__model.OrderViewModelSummaryItemResponse> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.put<__model.OrderViewModelSummaryItemResponse>(`/${pathParams.appId}/Order/${pathParams.id}`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to delete a order
   * http://undefined/swagger/swagger-ui.html#!/Order/DeleteOrder
   */
  DeleteOrder(params: DeleteOrderParams): Observable<__model.DeleteOrderResponseItemResponse> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.delete<__model.DeleteOrderResponseItemResponse>(`/${pathParams.appId}/Order/${pathParams.id}`, {headers: headerParams});
  }
}
