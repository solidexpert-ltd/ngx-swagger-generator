/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import * as __model from '../model';

export interface MapValue {
  control?: number;
  group?: __model.IdName;
  arrayOfObjects?: __model.IdName[];
  mapRef?: {[key: string]: number};
  mapInlinePrimitive?: {[key: string]: number};
  mapInlineRef?: {[key: string]: __model.IdName};
  arrayOfMaps?: {[key: string]: number}[];
}
