/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface PaymentDataViewModelSummary {
  /** format: uuid */
  id?: string;
  shortcut?: string;
  enable?: boolean;
  activeProvider?: __model.CashProvider;
  provider?: __model.PaymentProviderDefaultViewModel;
}
