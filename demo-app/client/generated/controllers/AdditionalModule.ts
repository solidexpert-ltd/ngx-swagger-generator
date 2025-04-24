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

export interface GetAdditionalModuleParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface GetServicePageParams {
  shortcut: string;
  'Selector.Filter'?: string;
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

export interface CreateServiceParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.Summary;
}

export interface GetServiceByIdParams {
  shortcut: string;
  /** format: uuid */
  id: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface UpdateServiceParams {
  shortcut: string;
  /** format: uuid */
  id: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.Summary;
}

export interface DeleteServiceParams {
  shortcut: string;
  /** format: uuid */
  id: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

@Injectable()
export class AdditionalModuleService {
  constructor(private http: HttpClient) {}

  /**
   * The method provider possibility to get a additional module
   * http://undefined/swagger/swagger-ui.html#!/AdditionalModule/GetAdditionalModule
   */
  GetAdditionalModule(params: GetAdditionalModuleParams): Observable<__model.ModuleViewModelResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<__model.ModuleViewModelResponseViewModel>(`/${pathParams.shortcut}/AdditionalModule`, {headers: headerParams});
  }

  /**
   * The method provider possibility to get a service page
   * http://undefined/swagger/swagger-ui.html#!/AdditionalModule/GetServicePage
   */
  GetServicePage(params: GetServicePageParams): Observable<__model.SummaryPageViewResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const queryParamBase = {
      'Selector.Filter': params['Selector.Filter'],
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
    return this.http.get<__model.SummaryPageViewResponseViewModel>(`/${pathParams.shortcut}/AdditionalModule/service`, {params: queryParams, headers: headerParams});
  }

  /**
   * The method provider possibility to create a service
   * http://undefined/swagger/swagger-ui.html#!/AdditionalModule/CreateService
   */
  CreateService(params: CreateServiceParams): Observable<__model.SummaryResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.SummaryResponseViewModel>(`/${pathParams.shortcut}/AdditionalModule/service`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to get a service by id
   * http://undefined/swagger/swagger-ui.html#!/AdditionalModule/GetServiceById
   */
  GetServiceById(params: GetServiceByIdParams): Observable<__model.SummaryResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
      id: params.id,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<__model.SummaryResponseViewModel>(`/${pathParams.shortcut}/AdditionalModule/service/${pathParams.id}`, {headers: headerParams});
  }

  /**
   * The method provider possibility to update a service
   * http://undefined/swagger/swagger-ui.html#!/AdditionalModule/UpdateService
   */
  UpdateService(params: UpdateServiceParams): Observable<__model.SummaryResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
      id: params.id,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.put<__model.SummaryResponseViewModel>(`/${pathParams.shortcut}/AdditionalModule/service/${pathParams.id}`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to delete a service
   * http://undefined/swagger/swagger-ui.html#!/AdditionalModule/DeleteService
   */
  DeleteService(params: DeleteServiceParams): Observable<__model.ResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
      id: params.id,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.delete<__model.ResponseViewModel>(`/${pathParams.shortcut}/AdditionalModule/service/${pathParams.id}`, {headers: headerParams});
  }
}
