/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface TransactionType {
  /** format: uuid */
  id?: string;
  /** format: uuid */
  cashModuleId?: string;
  color?: string;
  type?: string;
  canCashBack?: boolean;
  dashboardAction?: string;
  dashboard?: boolean;
  status?: __model.ServiceState;
  /** format: int32 */
  sortBy?: number;
  name?: string;
}
