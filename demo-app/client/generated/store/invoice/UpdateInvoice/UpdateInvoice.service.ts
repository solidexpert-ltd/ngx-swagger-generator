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
export class UpdateInvoiceFormService {
  form: FormGroup;
  constructor(
    private invoiceService: InvoiceService,
  ) {
    this.form = new FormGroup({
      id: new FormGroup({

      }, [Validators.required]),
      appId: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
      model: new FormGroup({
        id: new FormGroup({

        }, []),
        createdDate: new FormGroup({

        }, []),
        modificationDate: new FormGroup({

        }, []),
        invoiceNumber: new FormGroup({

        }, []),
        invoiceDate: new FormGroup({

        }, []),
        terms: new FormGroup({

        }, []),
        dueDate: new FormGroup({

        }, []),
        shipToId: new FormGroup({

        }, []),
        pickUpId: new FormGroup({

        }, []),
        description: new FormGroup({

        }, []),
        statusId: new FormGroup({

        }, []),
        invoiceTotalAmount: new FormGroup({

        }, []),
        invoiceTotalCurrency: new FormControl(undefined, []),
        invoiceLineViewModels: new FormGroup({

        }, []),
        orderId: new FormGroup({

        }, []),
        applicationId: new FormGroup({

        }, []),
        invoicePdfUrl: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.invoiceService.UpdateInvoice(data);
  }
}
