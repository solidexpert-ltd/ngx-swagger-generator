/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {PartyService} from '../../../controllers/Party';

@Injectable()
export class UpdatePartyLabelsFormService {
  form: FormGroup;
  constructor(
    private partyService: PartyService,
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
        labels: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.partyService.UpdatePartyLabels(data);
  }
}
