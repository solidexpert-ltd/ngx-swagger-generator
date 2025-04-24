/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface UserInformationViewModelSummary {
  /** format: uuid */
  id?: string;
  agreement?: boolean;
  city?: string;
  clientType?: string;
  country?: string;
  language?: string;
  /** format: date-time */
  dateOfBirth?: string;
  email?: string;
  facebookLink?: string;
  firstName?: string;
  googleplus?: string;
  instagram?: string;
  isCup?: boolean;
  twoStepAuth?: boolean;
  changePasswordNotification?: boolean;
  lastName?: string;
  site?: string;
  userPhone?: string;
  userPhoto?: string;
  vkLink?: string;
  deliveryMethod?: string;
  userRoles?: __model.StringStringKeyValuePair[];
}
