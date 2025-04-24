/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {DataService} from '../../../controllers/Data';

@Injectable()
export class CratePaymentDataFormService {
  form: FormGroup;
  constructor(
    private dataService: DataService,
  ) {
    this.form = new FormGroup({
      shortcut: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
      model: new FormGroup({
        id: new FormGroup({

        }, []),
        cashProvider: new FormControl(undefined, []),
        total: new FormGroup({
          amount: new FormGroup({

          }, []),
          currency: new FormControl(undefined, []),
        }, []),
        application: new FormGroup({

        }, []),
        orderKey: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.dataService.CratePaymentData(data);
  }
}
