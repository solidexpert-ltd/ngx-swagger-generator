/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {OrderService} from '../../../controllers/Order';

@Injectable()
export class UpdateOrderFormService {
  form: FormGroup;
  constructor(
    private orderService: OrderService,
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
        orderDate: new FormGroup({

        }, []),
        title: new FormGroup({

        }, []),
        description: new FormGroup({

        }, []),
        billToId: new FormGroup({

        }, []),
        shipToId: new FormGroup({

        }, []),
        shippingCostAmount: new FormGroup({

        }, []),
        shippingCostCurrency: new FormControl(undefined, []),
        shippingCost: new FormGroup({
          amount: new FormGroup({

          }, []),
          currency: new FormControl(undefined, []),
        }, []),
        applicationId: new FormGroup({

        }, []),
        orderTotalAmount: new FormGroup({

        }, []),
        orderTotalCurrency: new FormControl(undefined, []),
        orderLines: new FormGroup({

        }, []),
        contactId: new FormGroup({

        }, []),
        companyId: new FormGroup({

        }, []),
        contractId: new FormGroup({

        }, []),
        dueDate: new FormGroup({

        }, []),
        currency: new FormControl(undefined, []),
        parties: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.orderService.UpdateOrder(data);
  }
}
