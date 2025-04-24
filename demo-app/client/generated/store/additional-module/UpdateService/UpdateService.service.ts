/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {AdditionalModuleService} from '../../../controllers/AdditionalModule';

@Injectable()
export class UpdateServiceFormService {
  form: FormGroup;
  constructor(
    private additionalModuleService: AdditionalModuleService,
  ) {
    this.form = new FormGroup({
      shortcut: new FormGroup({

      }, [Validators.required]),
      id: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
      model: new FormGroup({
        id: new FormGroup({

        }, []),
        parentModuleId: new FormGroup({

        }, []),
        name: new FormGroup({

        }, []),
        price: new FormGroup({
          amount: new FormGroup({

          }, []),
          currency: new FormControl(undefined, []),
        }, []),
        isFixedPrice: new FormGroup({

        }, []),
        state: new FormControl(undefined, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.additionalModuleService.UpdateService(data);
  }
}
