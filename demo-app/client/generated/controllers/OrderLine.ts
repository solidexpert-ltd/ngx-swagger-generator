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

export interface CreateOrderLineViewModelParams {
  /** format: uuid */
  orderId: string;
  shortcut: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.OrderLineViewModel;
}

@Injectable()
export class OrderLineService {
  constructor(private http: HttpClient) {}

  /**
   * Creates new order line
   * http://undefined/swagger/swagger-ui.html#!/OrderLine/CreateOrderLineViewModel
   */
  CreateOrderLineViewModel(params: CreateOrderLineViewModelParams): Observable<__model.OrderLineViewModel> {
    const pathParams = {
      orderId: params.orderId,
      shortcut: params.shortcut,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.OrderLineViewModel>(`/${pathParams.shortcut}/OrderLine/${pathParams.orderId}`, bodyParams || {}, {headers: headerParams});
  }
}
