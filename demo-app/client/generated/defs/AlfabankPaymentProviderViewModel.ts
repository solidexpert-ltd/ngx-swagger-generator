/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

export interface AlfabankPaymentProviderViewModel {
  /** format: uuid */
  id?: string;
  /** format: uuid */
  cashLineId?: string;
  /** format: uuid */
  paymentModuleId?: string;
  username?: string;
  password?: string;
  returnUrl?: string;
  /** format: int32 */
  invoiceNumber?: number;
}
