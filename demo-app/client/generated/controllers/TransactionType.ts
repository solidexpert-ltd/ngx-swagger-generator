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

export interface GetTransactionListParams {
  /** format: uuid */
  appId: string;
  'Selector.Dashboard'?: boolean;
  /** format: int32 */
  Limit?: number;
  /** format: int32 */
  Page?: number;
  Sort?: string[];
  SortValue?: string[];
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface GetTransactionTypeByIdParams {
  /** format: uuid */
  appId: string;
  /** format: uuid */
  id: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface UpdateTransactionTypeParams {
  /** format: uuid */
  appId: string;
  /** format: uuid */
  id: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.TransactionType;
}

export interface DeleteTransactionTypeParams {
  /** format: uuid */
  appId: string;
  /** format: uuid */
  id: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface CreateTransactionTypeParams {
  /** format: uuid */
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.TransactionType;
}

@Injectable()
export class TransactionTypeService {
  constructor(private http: HttpClient) {}

  /**
   * The method provider possibility to get a transaction type list
   * http://undefined/swagger/swagger-ui.html#!/TransactionType/GetTransactionList
   */
  GetTransactionList(params: GetTransactionListParams): Observable<__model.TransactionTypePageViewResponseViewModel> {
    const pathParams = {
      appId: params.appId,
    };
    const queryParamBase = {
      'Selector.Dashboard': params['Selector.Dashboard'],
      Limit: params.Limit,
      Page: params.Page,
      Sort: params.Sort,
      SortValue: params.SortValue,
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
    return this.http.get<__model.TransactionTypePageViewResponseViewModel>(`/${pathParams.appId}/TransactionType`, {params: queryParams, headers: headerParams});
  }

  /**
   * The method provider possibility to get a transaction type by id
   * http://undefined/swagger/swagger-ui.html#!/TransactionType/GetTransactionTypeById
   */
  GetTransactionTypeById(params: GetTransactionTypeByIdParams): Observable<__model.TransactionTypeResponseViewModel> {
    const pathParams = {
      appId: params.appId,
      id: params.id,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<__model.TransactionTypeResponseViewModel>(`/${pathParams.appId}/TransactionType/${pathParams.id}`, {headers: headerParams});
  }

  /**
   * The method provider possibility to update a transaction type
   * http://undefined/swagger/swagger-ui.html#!/TransactionType/UpdateTransactionType
   */
  UpdateTransactionType(params: UpdateTransactionTypeParams): Observable<__model.TransactionTypeResponseViewModel> {
    const pathParams = {
      appId: params.appId,
      id: params.id,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.put<__model.TransactionTypeResponseViewModel>(`/${pathParams.appId}/TransactionType/${pathParams.id}`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to delete a transaction type
   * http://undefined/swagger/swagger-ui.html#!/TransactionType/DeleteTransactionType
   */
  DeleteTransactionType(params: DeleteTransactionTypeParams): Observable<__model.ResponseViewModel> {
    const pathParams = {
      appId: params.appId,
      id: params.id,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.delete<__model.ResponseViewModel>(`/${pathParams.appId}/TransactionType/${pathParams.id}`, {headers: headerParams});
  }

  /**
   * The method provider possibility to create a transaction type
   * http://undefined/swagger/swagger-ui.html#!/TransactionType/undefined
   */
  createTransactionType(params: CreateTransactionTypeParams): Observable<__model.TransactionTypeResponseViewModel> {
    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.TransactionTypeResponseViewModel>(`/${pathParams.appId}/TransactionType/CreateTransactionType`, bodyParams || {}, {headers: headerParams});
  }
}
