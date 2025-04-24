/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

import * as __model from '../model';

export interface CratePaymentDataParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.PaymentDataViewModelRequest;
}

@Injectable()
export class DataService {
  constructor(private http: HttpClient) {}

  /**
   * The method provider possibility to create a payment data
   * http://undefined/swagger/swagger-ui.html#!/Data/CratePaymentData
   */
  CratePaymentData(params: CratePaymentDataParams): Observable<__model.PaymentDataViewModelResponseResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.PaymentDataViewModelResponseResponseViewModel>(`/${pathParams.shortcut}/Data`, bodyParams || {}, {headers: headerParams});
  }
}
