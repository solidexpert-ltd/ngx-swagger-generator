/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {OrderService} from '../../../controllers/Order';

@Injectable()
export class PutOrderFormService {
  form: FormGroup;
  constructor(
    private orderService: OrderService,
  ) {
    this.form = new FormGroup({
      orderId: new FormControl(undefined, []),
      producer: new FormControl(undefined, []),
      model: new FormControl(undefined, []),
      customerName: new FormControl(undefined, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.orderService.putOrder(data);
  }
}
