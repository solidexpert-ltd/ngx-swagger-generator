/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface OrderApplicationEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: uuid */
  companyId?: string;
  shortcut?: string;
  enable?: boolean;
  defaultCurrency?: __model.Currency;
  activeProvider?: __model.CashProvider;
  orders?: __model.OrderEntity[];
  invoices?: __model.InvoiceEntity[];
  tenders?: __model.TenderEntity[];
  transactions?: __model.TransactionEntity[];
  settings?: __model.SettingEntity[];
  transactionTypes?: __model.TransactionTypeEntity[];
}
