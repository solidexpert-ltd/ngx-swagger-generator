/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface PostOrderRequest {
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
  shippingCost?: __model.Money;
  /** format: double */
  shippingCostAmount?: number;
  shippingCostCurrency?: __model.Currency;
  /** format: double */
  orderTotalAmount?: number;
  orderTotalCurrency?: __model.Currency;
  /** format: uuid */
  applicationId?: string;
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
