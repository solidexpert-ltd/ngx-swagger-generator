/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import * as __model from '../model';

export interface Participant {
  /** format: uuid */
  id?: string;
  /** format: date-time */
  createdDate?: string;
  /** format: date-time */
  modificationDate?: string;
  /** format: uuid */
  userInformationId?: string;
  /** format: uuid */
  partyId?: string;
  party?: __model.PartyEntity;
}
