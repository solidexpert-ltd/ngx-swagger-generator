/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface InvoiceEntityPageViewResponse {
  /** format: int32 */
  page?: number;
  /** format: int32 */
  count?: number;
  /** format: int32 */
  total?: number;
  elements?: __model.InvoiceEntity[];
  message?: string;
  /** format: int32 */
  statusCode?: number;
}
