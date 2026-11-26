/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {GoodsService} from '../../../controllers/Goods';

@Injectable()
export class GetGoodsListFormService {
  form: FormGroup;
  constructor(
    private goodsService: GoodsService,
  ) {
    this.form = new FormGroup({
      filter: new FormControl(undefined, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.goodsService.getGoodsList(data);
  }
}
