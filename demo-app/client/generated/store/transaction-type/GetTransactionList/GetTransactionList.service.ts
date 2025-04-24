/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {TransactionTypeService} from '../../../controllers/TransactionType';

@Injectable()
export class GetTransactionListFormService {
  form: FormGroup;
  constructor(
    private transactionTypeService: TransactionTypeService,
  ) {
    this.form = new FormGroup({
      appId: new FormGroup({

      }, [Validators.required]),
      'Selector.Dashboard': new FormGroup({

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
    return this.transactionTypeService.GetTransactionList(data);
  }
}
