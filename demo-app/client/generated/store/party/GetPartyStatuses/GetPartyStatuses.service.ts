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
export class GetPartyStatusesFormService {
  form: FormGroup;
  constructor(
    private partyService: PartyService,
  ) {
    this.form = new FormGroup({
      appId: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.partyService.GetPartyStatuses(data);
  }
}
