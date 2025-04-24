/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

export interface Private24PaymentProvider {
  /** format: uuid */
  id?: string;
  /** format: uuid */
  cashLineId?: string;
  /** format: uuid */
  paymentModuleId?: string;
  publicKey?: string;
  privateKey?: string;
  returnUrl?: string;
}
