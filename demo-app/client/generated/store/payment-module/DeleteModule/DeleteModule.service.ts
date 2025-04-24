/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {PaymentModuleService} from '../../../controllers/PaymentModule';

@Injectable()
export class DeleteModuleFormService {
  form: FormGroup;
  constructor(
    private paymentModuleService: PaymentModuleService,
  ) {
    this.form = new FormGroup({
      shortcut: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.paymentModuleService.DeleteModule(data);
  }
}
