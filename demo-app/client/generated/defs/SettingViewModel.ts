/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface SettingViewModel {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  type?: __model.SettingType;
  name?: string;
  shortcut?: string;
  icon?: string;
  color?: string;
  /** format: uuid */
  applicationId?: string;
  parties?: __model.PartyViewModel[];
}
