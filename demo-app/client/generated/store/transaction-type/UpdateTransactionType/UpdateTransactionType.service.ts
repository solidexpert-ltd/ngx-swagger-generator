/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {TransactionTypeService} from '../../../controllers/TransactionType';

@Injectable()
export class UpdateTransactionTypeFormService {
  form: FormGroup;
  constructor(
    private transactionTypeService: TransactionTypeService,
  ) {
    this.form = new FormGroup({
      appId: new FormGroup({

      }, [Validators.required]),
      id: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
      model: new FormGroup({
        id: new FormGroup({

        }, []),
        cashModuleId: new FormGroup({

        }, []),
        color: new FormGroup({

        }, []),
        type: new FormGroup({

        }, []),
        canCashBack: new FormGroup({

        }, []),
        dashboardAction: new FormGroup({

        }, []),
        dashboard: new FormGroup({

        }, []),
        status: new FormControl(undefined, []),
        sortBy: new FormGroup({

        }, []),
        name: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.transactionTypeService.UpdateTransactionType(data);
  }
}
