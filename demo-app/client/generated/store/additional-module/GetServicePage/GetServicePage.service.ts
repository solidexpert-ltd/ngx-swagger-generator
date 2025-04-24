/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {AdditionalModuleService} from '../../../controllers/AdditionalModule';

@Injectable()
export class GetServicePageFormService {
  form: FormGroup;
  constructor(
    private additionalModuleService: AdditionalModuleService,
  ) {
    this.form = new FormGroup({
      shortcut: new FormGroup({

      }, [Validators.required]),
      'Selector.Filter': new FormGroup({

      }, []),
      Limit: new FormGroup({

      }, []),
      Page: new FormGroup({

      }, []),
      Sort: new FormGroup({

      }, []),
      SortValue: new FormGroup({

      }, []),
      apiVersion: new FormGroup({

      }, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.additionalModuleService.GetServicePage(data);
  }
}
