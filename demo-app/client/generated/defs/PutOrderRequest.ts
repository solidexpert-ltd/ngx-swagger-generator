/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface PutOrderRequest {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: date-time */
  orderDate?: string;
  title?: string;
  description?: string;
  /** format: uuid */
  billToId?: string;
  /** format: uuid */
  shipToId?: string;
  /** format: double */
  shippingCostAmount?: number;
  shippingCostCurrency?: __model.Currency;
  shippingCost?: __model.Money;
  /** format: uuid */
  applicationId?: string;
  /** format: double */
  orderTotalAmount?: number;
  orderTotalCurrency?: __model.Currency;
  orderLines?: __model.OrderLineViewModel[];
  /** format: uuid */
  contactId?: string;
  /** format: uuid */
  companyId?: string;
  /** format: uuid */
  contractId?: string;
  /** format: date-time */
  dueDate?: string;
  currency?: __model.Currency;
  parties?: __model.PartyViewModel[];
}
