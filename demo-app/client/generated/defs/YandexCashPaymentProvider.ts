/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

export interface YandexCashPaymentProvider {
  /** format: uuid */
  id?: string;
  /** format: uuid */
  cashLineId?: string;
  /** format: uuid */
  paymentModuleId?: string;
  /** format: int32 */
  shopId?: number;
  /** format: int32 */
  scId?: number;
  /** format: double */
  exchangeRate?: number;
  secret?: string;
}
