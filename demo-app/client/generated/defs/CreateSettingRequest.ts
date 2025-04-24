/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface CreateSettingRequest {
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  type?: __model.SettingType;
  name?: string;
  icon?: string;
  color?: string;
  /** format: uuid */
  applicationId?: string;
}
