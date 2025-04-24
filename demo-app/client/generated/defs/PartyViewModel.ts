/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface PartyViewModel {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: date-time */
  date?: string;
  type?: string;
  subject?: string;
  content?: string;
  starred?: boolean;
  important?: boolean;
  unread?: boolean;
  partyType?: __model.PartyType;
  /** format: uuid */
  statusId?: string;
  /** format: uuid */
  orderId?: string;
  labels?: __model.SettingViewModel[];
}
