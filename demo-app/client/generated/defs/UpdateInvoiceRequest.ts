/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface UpdateInvoiceRequest {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: int32 */
  invoiceNumber?: number;
  /** format: date-time */
  invoiceDate?: string;
  terms?: string;
  /** format: date-time */
  dueDate?: string;
  /** format: uuid */
  shipToId?: string;
  /** format: uuid */
  pickUpId?: string;
  description?: string;
  /** format: uuid */
  statusId?: string;
  /** format: float */
  invoiceTotalAmount?: number;
  invoiceTotalCurrency?: __model.Currency;
  invoiceLineViewModels?: __model.InvoiceLineViewModel[];
  /** format: uuid */
  orderId?: string;
  /** format: uuid */
  applicationId?: string;
  invoicePdfUrl?: string;
}
