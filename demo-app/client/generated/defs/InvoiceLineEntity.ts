/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface InvoiceLineEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  title?: string;
  /** format: double */
  count?: number;
  measurement?: string;
  unitPrice?: __model.Money;
  totalPrice?: __model.Money;
  /** format: uuid */
  orderLineId?: string;
  orderLine?: __model.OrderLineEntity;
}
