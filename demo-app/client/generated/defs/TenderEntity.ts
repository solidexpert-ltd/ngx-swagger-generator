/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface TenderEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  tenderLines?: __model.TenderLineEntity[];
  /** format: int32 */
  tenderNumber?: number;
  terms?: string;
  /** format: date-time */
  tenderDate?: string;
  /** format: date-time */
  dueDate?: string;
  /** format: uuid */
  orderId?: string;
  order?: __model.OrderEntity;
  /** format: uuid */
  statusId?: string;
  status?: __model.SettingEntity;
  /** format: uuid */
  partyId?: string;
  party?: __model.PartyEntity;
  /** format: uuid */
  applicationId?: string;
  application?: __model.OrderApplicationEntity;
}
