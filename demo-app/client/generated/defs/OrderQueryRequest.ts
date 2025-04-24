/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface OrderQueryRequest {
  date?: __model.DateTimeFieldRequest;
  /** format: uuid */
  contactId?: string;
  /** format: uuid */
  companyId?: string;
  starred?: boolean;
  important?: boolean;
  unread?: boolean;
  partyType?: __model.PartyType;
  /** format: uuid */
  statusId?: string;
  labels?: __model.GuidFieldRequest;
}
