/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface Summary {
  /** format: uuid */
  id?: string;
  /** format: uuid */
  parentModuleId?: string;
  name?: string;
  price?: __model.Money;
  isFixedPrice?: boolean;
  state?: __model.ServiceState;
}
