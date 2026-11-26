/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import * as __model from '../model';

export interface ArrayStructure {
  arrayObjectRef: __model.IdName[];
  arrayStringInline: string[];
  arrayArrayStringsRef: __model.StringArray[];
  arrayArrayObjectRef: __model.IdNameArray[];
  nestedArray: string[][];
  nestedRefsArray: __model.IdNameArrayArray[];
}
