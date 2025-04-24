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

export interface GetPartyStatusesParams {
  /** format: uuid */
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface CreatePartyParams {
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.PostPartyRequest;
}

export interface UpdatePartyParams {
  /** format: uuid */
  id?: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.PutPartyRequest;
}

export interface UpdatePartyLabelsParams {
  /** format: uuid */
  id: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.PutPartyLabelsRequest;
}

@Injectable()
export class PartyService {
  constructor(private http: HttpClient) {}

  /**
   * The method provide information about how many parties we have with each status
   * http://undefined/swagger/swagger-ui.html#!/Party/GetPartyStatuses
   */
  GetPartyStatuses(params: GetPartyStatusesParams): Observable<__model.PartyStatusWithCountViewModel[]> {
    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<__model.PartyStatusWithCountViewModel[]>(`/${pathParams.appId}/Party/statuses`, {headers: headerParams});
  }

  /**
   * The method provider possibility to create a party
   * http://undefined/swagger/swagger-ui.html#!/Party/CreateParty
   */
  CreateParty(params: CreatePartyParams): Observable<__model.PartyViewModelItemResponse> {
    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.PartyViewModelItemResponse>(`/${pathParams.appId}/Party`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to update a party
   * http://undefined/swagger/swagger-ui.html#!/Party/UpdateParty
   */
  UpdateParty(params: UpdatePartyParams): Observable<__model.PartyViewModelItemResponse> {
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

    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.put<__model.PartyViewModelItemResponse>(`/${pathParams.appId}/Party`, bodyParams || {}, {params: queryParams, headers: headerParams});
  }

  /**
   * The method provider possibility to update a party labels
   * http://undefined/swagger/swagger-ui.html#!/Party/UpdatePartyLabels
   */
  UpdatePartyLabels(params: UpdatePartyLabelsParams): Observable<__model.PartyViewModelItemResponse> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.put<__model.PartyViewModelItemResponse>(`/${pathParams.appId}/Party/${pathParams.id}`, bodyParams || {}, {headers: headerParams});
  }
}
