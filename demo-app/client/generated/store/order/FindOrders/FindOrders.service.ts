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
export class FindOrdersFormService {
  form: FormGroup;
  constructor(
    private orderService: OrderService,
  ) {
    this.form = new FormGroup({
      appId: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
      model: new FormGroup({
        page: new FormGroup({

        }, []),
        sort: new FormGroup({

        }, []),
        sortValue: new FormGroup({

        }, []),
        selector: new FormGroup({
          date: new FormGroup({
            gt: new FormGroup({

            }, []),
            lt: new FormGroup({

            }, []),
            eq: new FormGroup({

            }, []),
            in: new FormGroup({

            }, []),
          }, []),
          contactId: new FormGroup({

          }, []),
          companyId: new FormGroup({

          }, []),
          starred: new FormGroup({

          }, []),
          important: new FormGroup({

          }, []),
          unread: new FormGroup({

          }, []),
          partyType: new FormControl(undefined, []),
          statusId: new FormGroup({

          }, []),
          labels: new FormGroup({
            gt: new FormGroup({

            }, []),
            lt: new FormGroup({

            }, []),
            eq: new FormGroup({

            }, []),
            in: new FormGroup({

            }, []),
          }, []),
        }, []),
        limit: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.orderService.FindOrders(data);
  }
}
