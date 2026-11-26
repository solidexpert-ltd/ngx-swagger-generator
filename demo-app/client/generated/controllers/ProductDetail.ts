/* tslint:disable:max-line-length */
/**
 * ngx-swagger-generator demo
 * 1.0.0
 * localhost/api-base-path
 */

import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

export interface ProductDetailParams {
  productId: number;
}

@Injectable()
export class ProductDetailService {
  constructor(private http: HttpClient) {}

  /** http://localhost/swagger/swagger-ui.html#!/ProductDetail/productDetail */
  productDetail(params: ProductDetailParams): Observable<void> {
    const pathParams = {
      productId: params.productId,
    };
    return this.http.get<void>(`/api-base-path/product-detail/${pathParams.productId}`);
  }
  productDetail_(productId: number): Observable<void> {
    return this.productDetail({productId});
  }

}
