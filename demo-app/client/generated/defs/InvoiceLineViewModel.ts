/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface InvoiceLineViewModel {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  title?: string;
  unitPrice?: __model.Money;
  /** format: double */
  count?: number;
  measurement?: string;
  totalPrice?: __model.Money;
}
