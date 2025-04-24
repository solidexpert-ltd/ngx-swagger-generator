/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface InvoiceEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: int32 */
  invoiceNumber?: number;
  terms?: string;
  description?: string;
  /** format: date-time */
  dueDate?: string;
  invoicePdfUrl?: string;
  /** format: date-time */
  invoiceDate?: string;
  invoiceTotal?: __model.Money;
  invoiceLines?: __model.InvoiceLineEntity[];
  /** format: uuid */
  applicationId?: string;
  application?: __model.OrderApplicationEntity;
  /** format: uuid */
  partyId?: string;
  party?: __model.PartyEntity;
  /** format: uuid */
  orderId?: string;
  order?: __model.OrderEntity;
  /** format: uuid */
  statusId?: string;
  status?: __model.SettingEntity;
}
