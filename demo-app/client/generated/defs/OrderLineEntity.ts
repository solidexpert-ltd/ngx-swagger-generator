/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface OrderLineEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  title?: string;
  description?: string;
  lineType?: string;
  /** format: uuid */
  objectId?: string;
  /** format: uuid */
  orderId?: string;
  order?: __model.OrderEntity;
  /** format: double */
  unitPriceAmount?: number;
  unitPriceCurrency?: __model.Currency;
  /** format: double */
  totalPriceAmount?: number;
  totalPriceCurrency?: __model.Currency;
  /** format: double */
  count?: number;
  /** format: uuid */
  taxId?: string;
  tax?: __model.TaxEntity;
}
