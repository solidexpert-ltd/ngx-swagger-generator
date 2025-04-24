/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {Injectable} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {CompanyService} from '../../../controllers/Company';

@Injectable()
export class GetCompanyViewFormService {
  form: FormGroup;
  constructor(
    private companyService: CompanyService,
  ) {
    this.form = new FormGroup({
      query: new FormGroup({

      }, []),
      apiVersion: new FormGroup({

      }, []),
    });
  }

  submit(raw = false) {
    const data = raw ?
      this.form.getRawValue() :
      this.form.value;
    return this.companyService.GetCompanyView(data);
  }
}
