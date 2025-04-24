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
export class CreatePaymentByYandexCashFormService {
  form: FormGroup;
  constructor(
    private paymentModuleService: PaymentModuleService,
  ) {
    this.form = new FormGroup({
      shortcut: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
      model: new FormGroup({
        id: new FormGroup({

        }, []),
        cashLineId: new FormGroup({

        }, []),
        paymentModuleId: new FormGroup({

        }, []),
        shopId: new FormGroup({

        }, []),
        scId: new FormGroup({

        }, []),
        exchangeRate: new FormGroup({

        }, []),
        secret: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.paymentModuleService.CreatePaymentByYandexCash(data);
  }
}
