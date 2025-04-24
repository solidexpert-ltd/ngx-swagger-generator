/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {InvoiceService} from '../../../controllers/Invoice';

@Injectable()
export class GetInvoicePageFormService {
  form: FormGroup;
  constructor(
    private invoiceService: InvoiceService,
  ) {
    this.form = new FormGroup({
      appId: new FormGroup({

      }, [Validators.required]),
      'Selector.Date.Gt': new FormGroup({

      }, []),
      'Selector.Date.Lt': new FormGroup({

      }, []),
      'Selector.Date.Eq': new FormGroup({

      }, []),
      'Selector.Date.In': new FormGroup({

      }, []),
      'Selector.ContactId': new FormGroup({

      }, []),
      'Selector.CompanyId': new FormGroup({

      }, []),
      'Selector.Starred': new FormGroup({

      }, []),
      'Selector.Important': new FormGroup({

      }, []),
      'Selector.Unread': new FormGroup({

      }, []),
      'Selector.PartyType': new FormControl(undefined, []),
      'Selector.StatusId': new FormGroup({

      }, []),
      'Selector.Labels.Gt': new FormGroup({

      }, []),
      'Selector.Labels.Lt': new FormGroup({

      }, []),
      'Selector.Labels.Eq': new FormGroup({

      }, []),
      'Selector.Labels.In': new FormGroup({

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
    return this.invoiceService.GetInvoicePage(data);
  }
}
