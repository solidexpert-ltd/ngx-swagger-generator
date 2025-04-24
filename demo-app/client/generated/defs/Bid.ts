/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface Bid {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  unitPrice?: __model.Money;
  totalPrice?: __model.Money;
  notice?: string;
  /** format: uuid */
  companyId?: string;
  /** format: uuid */
  tenderLineId?: string;
  tenderLine?: __model.TenderLineEntity;
}
