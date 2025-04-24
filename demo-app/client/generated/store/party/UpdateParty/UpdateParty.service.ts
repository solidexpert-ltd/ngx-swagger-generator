/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {PartyService} from '../../../controllers/Party';

@Injectable()
export class UpdatePartyFormService {
  form: FormGroup;
  constructor(
    private partyService: PartyService,
  ) {
    this.form = new FormGroup({
      id: new FormGroup({

      }, []),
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
        partyType: new FormControl(undefined, []),
        statusId: new FormGroup({

        }, []),
        orderId: new FormGroup({

        }, []),
        type: new FormGroup({

        }, []),
        date: new FormGroup({

        }, []),
        subject: new FormGroup({

        }, []),
        content: new FormGroup({

        }, []),
        starred: new FormGroup({

        }, []),
        important: new FormGroup({

        }, []),
        unread: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.partyService.UpdateParty(data);
  }
}
