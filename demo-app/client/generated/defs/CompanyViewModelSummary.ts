/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

export interface CompanyViewModelSummary {
  /** format: uuid */
  id?: string;
  shortcut?: string;
  /** format: double */
  latitude?: number;
  /** format: double */
  longitude?: number;
  active?: boolean;
  pro?: boolean;
  /** format: int32 */
  pageViews?: number;
  facebook?: string;
  vk?: string;
  instagram?: string;
  twitter?: string;
  skype?: string;
  verified?: boolean;
  site?: string;
  teaserImage?: string;
  coverImage?: string;
  /** format: uuid */
  locationId?: string;
  /** format: int32 */
  lastDocumentCode?: number;
  /** format: uuid */
  rootDirectoryId?: string;
  name?: string;
}
