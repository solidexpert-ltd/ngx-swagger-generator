/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {Injectable} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {LoginService} from '../../../controllers/Login';

@Injectable()
export class LoginFormService {
  form: FormGroup;
  constructor(
    private loginService: LoginService,
  ) {
    this.form = new FormGroup({
      loginDto: new FormGroup({

      }, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.loginService.login(data);
  }
}
