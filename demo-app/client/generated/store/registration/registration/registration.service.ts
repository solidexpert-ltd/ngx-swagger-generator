/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {RegistrationService} from '../../../controllers/Registration';

@Injectable()
export class RegistrationFormService {
  form: FormGroup;
  constructor(
    private registrationService: RegistrationService,
  ) {
    this.form = new FormGroup({
      registrationType: new FormControl(undefined, []),
      email: new FormControl(undefined, []),
      password1: new FormControl(undefined, []),
      password2: new FormControl(undefined, []),
      selfRefParam: new FormGroup({

      }, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.registrationService.registration(data);
  }
}
