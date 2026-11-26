/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {CareerService} from '../../../controllers/Career';

@Injectable()
export class PositionsFormService {
  form: FormGroup;
  constructor(
    private careerService: CareerService,
  ) {
    this.form = new FormGroup({
      version: new FormControl(undefined, [Validators.required]),
      positionId: new FormControl(undefined, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.careerService.positions(data);
  }
}
