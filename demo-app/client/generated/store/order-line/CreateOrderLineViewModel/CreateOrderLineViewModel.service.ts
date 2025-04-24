/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {OrderLineService} from '../../../controllers/OrderLine';

@Injectable()
export class CreateOrderLineViewModelFormService {
  form: FormGroup;
  constructor(
    private orderLineService: OrderLineService,
  ) {
    this.form = new FormGroup({
      orderId: new FormGroup({

      }, [Validators.required]),
      shortcut: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
      model: new FormGroup({
        id: new FormGroup({

        }, []),
        title: new FormGroup({

        }, []),
        description: new FormGroup({

        }, []),
        lineType: new FormGroup({

        }, []),
        objectId: new FormGroup({

        }, []),
        orderId: new FormGroup({

        }, []),
        createdDate: new FormGroup({

        }, []),
        modificationDate: new FormGroup({

        }, []),
        unitPrice: new FormGroup({
          amount: new FormGroup({

          }, []),
          currency: new FormControl(undefined, []),
        }, []),
        count: new FormGroup({

        }, []),
        taxEntity: new FormGroup({
          id: new FormGroup({

          }, []),
          createdDate: new FormGroup({

          }, []),
          modificationDate: new FormGroup({

          }, []),
          name: new FormGroup({

          }, []),
          rate: new FormGroup({

          }, []),
        }, []),
        totalPrice: new FormGroup({
          amount: new FormGroup({

          }, []),
          currency: new FormControl(undefined, []),
        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.orderLineService.CreateOrderLineViewModel(data);
  }
}
