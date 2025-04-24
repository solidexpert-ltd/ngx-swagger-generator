/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

/** the setting, can be Status, Label, etc. */
export interface SettingEntity {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  type?: __model.SettingType;
  name?: string;
  icon?: string;
  color?: string;
  /** shortcut of the setting */
  shortcut?: string;
  /** format: uuid */
  applicationId?: string;
  application?: __model.OrderApplicationEntity;
  /** we can have many parties with the same status, labels, etc. */
  parties?: __model.PartyEntity[];
}
