/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface TransactionTypeEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: uuid */
  cashModuleId?: string;
  color?: string;
  type?: __model.SystemTransactionType;
  dashboardAction?: string;
  dashboard?: boolean;
  status?: __model.ServiceState;
  /** format: int32 */
  sortBy?: number;
  name?: string;
  application?: __model.OrderApplicationEntity;
}
