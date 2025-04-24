/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface TransactionEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: date-time */
  date?: string;
  amount?: __model.Money;
  /** format: uuid */
  lineTypeId?: string;
  /** format: uuid */
  userId?: string;
  /** format: uuid */
  orderId?: string;
  order?: __model.OrderEntity;
  /** format: uuid */
  transactionTypeId?: string;
  transactionType?: __model.TransactionTypeEntity;
  properties?: __model.CheckLineProperty[];
}
