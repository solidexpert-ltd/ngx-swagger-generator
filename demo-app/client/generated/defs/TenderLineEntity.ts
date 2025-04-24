/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface TenderLineEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: uuid */
  orderLineId?: string;
  orderLine?: __model.OrderLineEntity;
  title?: string;
  /** format: double */
  count?: number;
  measurement?: string;
  bids?: __model.Bid[];
  /** format: uuid */
  tenderId?: string;
  tender?: __model.TenderEntity;
}
