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
export class FindSettingsFormService {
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
        page: new FormGroup({

        }, []),
        sort: new FormGroup({

        }, []),
        sortValue: new FormGroup({

        }, []),
        selector: new FormGroup({
          applicationId: new FormGroup({
            gt: new FormGroup({

            }, []),
            lt: new FormGroup({

            }, []),
            eq: new FormGroup({

            }, []),
            in: new FormGroup({

            }, []),
          }, []),
          settingType: new FormGroup({
            gt: new FormControl(undefined, []),
            lt: new FormControl(undefined, []),
            eq: new FormControl(undefined, []),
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
    return this.settingsService.FindSettings(data);
  }
}
