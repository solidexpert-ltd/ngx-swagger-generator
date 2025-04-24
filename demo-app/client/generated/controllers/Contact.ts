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

export interface GetUserContactParams {
  query?: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

@Injectable()
export class ContactService {
  constructor(private http: HttpClient) {}

  /**
   * The method provider possibility to get a user contact
   * http://undefined/swagger/swagger-ui.html#!/Contact/GetUserContact
   */
  GetUserContact(params: GetUserContactParams): Observable<__model.UserInformationViewModelSummaryPageView> {
    const queryParamBase = {
      query: params.query,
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
    return this.http.get<__model.UserInformationViewModelSummaryPageView>(`/${pathParams.appId}/Contact/GetUserContact`, {params: queryParams, headers: headerParams});
  }
}
