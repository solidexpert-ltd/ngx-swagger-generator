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

export interface GetInvoicePageParams {
  /** format: uuid */
  appId: string;
  /** format: date-time */
  'Selector.Date.Gt'?: string;
  /** format: date-time */
  'Selector.Date.Lt'?: string;
  /** format: date-time */
  'Selector.Date.Eq'?: string;
  'Selector.Date.In'?: string[];
  /** format: uuid */
  'Selector.ContactId'?: string;
  /** format: uuid */
  'Selector.CompanyId'?: string;
  'Selector.Starred'?: boolean;
  'Selector.Important'?: boolean;
  'Selector.Unread'?: boolean;
  'Selector.PartyType'?: __model.PartyType;
  /** format: uuid */
  'Selector.StatusId'?: string;
  /** format: uuid */
  'Selector.Labels.Gt'?: string;
  /** format: uuid */
  'Selector.Labels.Lt'?: string;
  /** format: uuid */
  'Selector.Labels.Eq'?: string;
  'Selector.Labels.In'?: string[];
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

export interface CreateInvoiceParams {
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.PostInvoiceRequest;
}

export interface GetInvoiceByIdParams {
  /** format: uuid */
  id: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface UpdateInvoiceParams {
  /** format: uuid */
  id: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.UpdateInvoiceRequest;
}

@Injectable()
export class InvoiceService {
  constructor(private http: HttpClient) {}

  /**
   * The method provider possibility to get a invoice page
   * http://undefined/swagger/swagger-ui.html#!/Invoice/GetInvoicePage
   */
  GetInvoicePage(params: GetInvoicePageParams): Observable<__model.InvoiceEntityPageViewResponseResponseViewModel> {
    const pathParams = {
      appId: params.appId,
    };
    const queryParamBase = {
      'Selector.Date.Gt': params['Selector.Date.Gt'],
      'Selector.Date.Lt': params['Selector.Date.Lt'],
      'Selector.Date.Eq': params['Selector.Date.Eq'],
      'Selector.Date.In': params['Selector.Date.In'],
      'Selector.ContactId': params['Selector.ContactId'],
      'Selector.CompanyId': params['Selector.CompanyId'],
      'Selector.Starred': params['Selector.Starred'],
      'Selector.Important': params['Selector.Important'],
      'Selector.Unread': params['Selector.Unread'],
      'Selector.PartyType': params['Selector.PartyType'],
      'Selector.StatusId': params['Selector.StatusId'],
      'Selector.Labels.Gt': params['Selector.Labels.Gt'],
      'Selector.Labels.Lt': params['Selector.Labels.Lt'],
      'Selector.Labels.Eq': params['Selector.Labels.Eq'],
      'Selector.Labels.In': params['Selector.Labels.In'],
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
    return this.http.get<__model.InvoiceEntityPageViewResponseResponseViewModel>(`/${pathParams.appId}/Invoice`, {params: queryParams, headers: headerParams});
  }

  /**
   * The method provider possibility to create a invoice
   * http://undefined/swagger/swagger-ui.html#!/Invoice/CreateInvoice
   */
  CreateInvoice(params: CreateInvoiceParams): Observable<__model.PostInvoiceResponseResponseViewModel> {
    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.PostInvoiceResponseResponseViewModel>(`/${pathParams.appId}/Invoice`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to get a invoice by id
   * http://undefined/swagger/swagger-ui.html#!/Invoice/GetInvoiceById
   */
  GetInvoiceById(params: GetInvoiceByIdParams): Observable<__model.OrderViewModelDetailsResponseViewModel> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<__model.OrderViewModelDetailsResponseViewModel>(`/${pathParams.appId}/Invoice/${pathParams.id}`, {headers: headerParams});
  }

  /**
   * The method provider possibility to update a invoice
   * http://undefined/swagger/swagger-ui.html#!/Invoice/UpdateInvoice
   */
  UpdateInvoice(params: UpdateInvoiceParams): Observable<__model.UpdateInvoiceResponseResponseViewModel> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.put<__model.UpdateInvoiceResponseResponseViewModel>(`/${pathParams.appId}/Invoice/${pathParams.id}`, bodyParams || {}, {headers: headerParams});
  }
}
