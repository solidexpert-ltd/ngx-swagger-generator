/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {SettingsService} from '../../../controllers/Settings';

@Injectable()
export class CreateSettingFormService {
  form: FormGroup;
  constructor(
    private settingsService: SettingsService,
  ) {
    this.form = new FormGroup({
      appId: new FormGroup({

      }, [Validators.required]),
      apiVersion: new FormGroup({

      }, []),
      model: new FormGroup({
        createdDate: new FormGroup({

        }, []),
        modificationDate: new FormGroup({

        }, []),
        type: new FormControl(undefined, []),
        name: new FormGroup({

        }, []),
        icon: new FormGroup({

        }, []),
        color: new FormGroup({

        }, []),
        applicationId: new FormGroup({

        }, []),
      }, [Validators.required]),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.settingsService.CreateSetting(data);
  }
}
