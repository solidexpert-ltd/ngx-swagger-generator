/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface PaymentDataViewModelRequest {
  /** format: uuid */
  id?: string;
  cashProvider?: __model.CashProvider;
  total?: __model.Money;
  application?: string;
  /** format: int32 */
  orderKey?: number;
}
