/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface CheckLineProperty {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  name?: string;
  value?: string;
  /** format: uuid */
  transactionId?: string;
  transaction?: __model.TransactionEntity;
}
