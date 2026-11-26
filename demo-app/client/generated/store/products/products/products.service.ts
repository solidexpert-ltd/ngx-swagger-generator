/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ProductsService} from '../../../controllers/Products';

@Injectable()
export class ProductsFormService {
  form: FormGroup;
  constructor(
    private productsService: ProductsService,
  ) {
    this.form = new FormGroup({
      stringField: new FormControl(undefined, []),
      int32Field: new FormControl(undefined, []),
      BooleanField: new FormControl(undefined, []),
      longField: new FormControl(undefined, []),
      floatField: new FormControl(undefined, []),
      doubleField: new FormControl(undefined, []),
      dateField: new FormControl(undefined, []),
      dateTimeField: new FormControl(undefined, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.productsService.products(data);
  }
}
