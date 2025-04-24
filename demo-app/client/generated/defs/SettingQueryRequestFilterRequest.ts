/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface SettingQueryRequestFilterRequest {
  /** format: int32 */
  page?: number;
  sort?: string[];
  sortValue?: string[];
  selector?: __model.SettingQueryRequest;
  /** format: int32 */
  limit?: number;
}
