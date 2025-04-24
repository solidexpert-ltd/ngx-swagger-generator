/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface WalletOnePaymentProvider {
  /** format: uuid */
  id?: string;
  /** format: uuid */
  cashLineId?: string;
  /** format: uuid */
  paymentModuleId?: string;
  /** format: int64 */
  wmiMerchantId?: number;
  wmiCurrencyId?: __model.Currency;
  wmiSignature?: string;
}
