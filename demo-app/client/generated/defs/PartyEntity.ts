/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

/** this is a counter agent (party) of order, invoice, etc. */
export interface PartyEntity {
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
  /**
   * the status of party, one party can have only one current status
   * format: uuid
   */
  statusId?: string;
  status?: __model.SettingEntity;
  /** format: uuid */
  orderId?: string;
  order?: __model.OrderEntity;
  attachments?: __model.AttachmentEntity[];
  participants?: __model.Participant[];
  labels?: __model.SettingEntity[];
}
