/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface OrderEntity {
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
  /** format: int32 */
  orderNumber?: number;
  orderLines?: __model.OrderLineEntity[];
  /** format: uuid */
  billToId?: string;
  /** format: uuid */
  shipToId?: string;
  /** format: double */
  shippingCostAmount?: number;
  shippingCostCurrency?: __model.Currency;
  /** format: double */
  orderTotalAmount?: number;
  orderTotalCurrency?: __model.Currency;
  /** format: uuid */
  contactId?: string;
  /** format: uuid */
  companyId?: string;
  /** format: uuid */
  contractId?: string;
  /** format: date-time */
  dueDate?: string;
  currency?: __model.Currency;
  /** format: double */
  amountDueAmount?: number;
  amountDueCurrency?: __model.Currency;
  /** format: uuid */
  applicationId?: string;
  application?: __model.OrderApplicationEntity;
  transactions?: __model.TransactionEntity[];
  parties?: __model.PartyEntity[];
}
