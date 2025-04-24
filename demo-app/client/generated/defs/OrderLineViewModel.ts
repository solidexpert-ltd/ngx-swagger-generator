/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface OrderLineViewModel {
  /** format: uuid */
  id?: string;
  title?: string;
  description?: string;
  lineType?: string;
  /** format: uuid */
  objectId?: string;
  /** format: uuid */
  orderId?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  unitPrice?: __model.Money;
  /** format: double */
  count?: number;
  taxEntity?: __model.TaxViewModel;
  totalPrice?: __model.Money;
}
