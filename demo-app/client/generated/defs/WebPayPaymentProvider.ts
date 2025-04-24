/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

export interface WebPayPaymentProvider {
  /** format: uuid */
  id?: string;
  /** format: uuid */
  cashLineId?: string;
  /** format: uuid */
  paymentModuleId?: string;
  /** format: int32 */
  merchantId?: number;
  secret?: string;
}
