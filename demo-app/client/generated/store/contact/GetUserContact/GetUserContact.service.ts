/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {ContactService} from '../../../controllers/Contact';

@Injectable()
export class GetUserContactFormService {
  form: FormGroup;
  constructor(
    private contactService: ContactService,
  ) {
    this.form = new FormGroup({
      query: new FormGroup({

      }, []),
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
    return this.contactService.GetUserContact(data);
  }
}
