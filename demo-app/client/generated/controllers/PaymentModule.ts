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

export interface GetPaymentParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface DeleteModuleParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface CreatePaymentByAlfaBankParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.AlfabankPaymentProviderViewModel;
}

export interface CreatePaymentByPrivat24Params {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.Private24PaymentProvider;
}

export interface CreatePaymentByWalletOneParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.WalletOnePaymentProvider;
}

export interface CreatePaymentByWebPayParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.WebPayPaymentProvider;
}

export interface CreatePaymentByYandexCashParams {
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.YandexCashPaymentProvider;
}

@Injectable()
export class PaymentModuleService {
  constructor(private http: HttpClient) {}

  /**
   * Gets the Payment module
   * http://undefined/swagger/swagger-ui.html#!/PaymentModule/GetPayment
   */
  GetPayment(params: GetPaymentParams): Observable<__model.PaymentDataViewModelSummary> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<__model.PaymentDataViewModelSummary>(`/${pathParams.shortcut}/PaymentModule`, {headers: headerParams});
  }

  /**
   * Disactivates payment module
   * http://undefined/swagger/swagger-ui.html#!/PaymentModule/DeleteModule
   */
  DeleteModule(params: DeleteModuleParams): Observable<__model.ResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.delete<__model.ResponseViewModel>(`/${pathParams.shortcut}/PaymentModule`, {headers: headerParams});
  }

  /**
   * Adds Alfabank payment provider
   * http://undefined/swagger/swagger-ui.html#!/PaymentModule/CreatePaymentByAlfaBank
   */
  CreatePaymentByAlfaBank(params: CreatePaymentByAlfaBankParams): Observable<__model.PaymentDataViewModelSummaryResponseViewModel> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.PaymentDataViewModelSummaryResponseViewModel>(`/${pathParams.shortcut}/PaymentModule/alfabank`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * Adds Private24 payment provider
   * http://undefined/swagger/swagger-ui.html#!/PaymentModule/CreatePaymentByPrivat24
   */
  CreatePaymentByPrivat24(params: CreatePaymentByPrivat24Params): Observable<__model.PaymentDataViewModelSummary> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.PaymentDataViewModelSummary>(`/${pathParams.shortcut}/PaymentModule/privat24`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * Adds WalletOne payment provider
   * http://undefined/swagger/swagger-ui.html#!/PaymentModule/CreatePaymentByWalletOne
   */
  CreatePaymentByWalletOne(params: CreatePaymentByWalletOneParams): Observable<__model.PaymentDataViewModelSummary> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.PaymentDataViewModelSummary>(`/${pathParams.shortcut}/PaymentModule/WalletOne`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * Adds WebPay payment provider
   * http://undefined/swagger/swagger-ui.html#!/PaymentModule/CreatePaymentByWebPay
   */
  CreatePaymentByWebPay(params: CreatePaymentByWebPayParams): Observable<__model.PaymentDataViewModelSummary> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.PaymentDataViewModelSummary>(`/${pathParams.shortcut}/PaymentModule/WebPay`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * Adds YandexCash payment provider
   * http://undefined/swagger/swagger-ui.html#!/PaymentModule/CreatePaymentByYandexCash
   */
  CreatePaymentByYandexCash(params: CreatePaymentByYandexCashParams): Observable<__model.PaymentDataViewModelSummary> {
    const pathParams = {
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.PaymentDataViewModelSummary>(`/${pathParams.shortcut}/PaymentModule/YandexCash`, bodyParams || {}, {headers: headerParams});
  }
}
