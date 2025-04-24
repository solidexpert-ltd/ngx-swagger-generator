/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormGroup, Validators} from '@angular/forms';
import {SettingsService} from '../../../controllers/Settings';

@Injectable()
export class DeleteSettingFormService {
  form: FormGroup;
  constructor(
    private settingsService: SettingsService,
  ) {
    this.form = new FormGroup({
      id: new FormGroup({

      }, [Validators.required]),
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
    return this.settingsService.DeleteSetting(data);
  }
}
