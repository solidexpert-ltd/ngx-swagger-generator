/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface PostPartyRequest {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  partyType?: __model.PartyType;
  /** format: uuid */
  statusId?: string;
  /** format: uuid */
  orderId?: string;
  type?: string;
  /** format: date-time */
  date?: string;
  subject?: string;
  content?: string;
  starred?: boolean;
  important?: boolean;
  unread?: boolean;
}
