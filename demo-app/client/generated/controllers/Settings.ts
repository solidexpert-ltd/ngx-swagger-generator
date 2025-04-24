/* tslint:disable:max-line-length */
/**
 * Solidex.Order
 * 1.0
 * undefined
 */

import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

import * as __model from '../model';

export interface CreateSettingParams {
  /** format: uuid */
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.CreateSettingRequest;
}

export interface FindSettingsParams {
  /** format: uuid */
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.SettingQueryRequestFilterRequest;
}

export interface GetSettingParams {
  /** format: uuid */
  id: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

export interface UpdateSettingParams {
  /** format: uuid */
  id: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
  model: __model.SettingViewModel;
}

export interface DeleteSettingParams {
  /** format: uuid */
  id: string;
  appId: string;
  /**
   * The requested API version
   * default: 1.0
   */
  apiVersion?: string;
}

@Injectable()
export class SettingsService {
  constructor(private http: HttpClient) {}

  /**
   * The method provider possibility to create a setting
   * http://undefined/swagger/swagger-ui.html#!/Settings/CreateSetting
   */
  CreateSetting(params: CreateSettingParams): Observable<__model.SettingViewModelItemResponse> {
    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.SettingViewModelItemResponse>(`/${pathParams.appId}/Settings`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to receive a search setting
   * http://undefined/swagger/swagger-ui.html#!/Settings/FindSettings
   */
  FindSettings(params: FindSettingsParams): Observable<__model.SettingViewModel[]> {
    const pathParams = {
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.post<__model.SettingViewModel[]>(`/${pathParams.appId}/Settings/_find`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to get the setting
   * http://undefined/swagger/swagger-ui.html#!/Settings/GetSetting
   */
  GetSetting(params: GetSettingParams): Observable<__model.SettingEntityItemResponse> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.get<__model.SettingEntityItemResponse>(`/${pathParams.appId}/Settings/${pathParams.id}`, {headers: headerParams});
  }

  /**
   * The method provider possibility to update the setting
   * http://undefined/swagger/swagger-ui.html#!/Settings/UpdateSetting
   */
  UpdateSetting(params: UpdateSettingParams): Observable<__model.SettingViewModelItemResponse> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    const bodyParams = params.model;

    return this.http.put<__model.SettingViewModelItemResponse>(`/${pathParams.appId}/Settings/${pathParams.id}`, bodyParams || {}, {headers: headerParams});
  }

  /**
   * The method provider possibility to delete the setting
   * http://undefined/swagger/swagger-ui.html#!/Settings/DeleteSetting
   */
  DeleteSetting(params: DeleteSettingParams): Observable<__model.DeleteResponse> {
    const pathParams = {
      id: params.id,
      appId: params.appId,
    };
    const headerParams = new HttpHeaders({
      apiVersion: params.apiVersion.toString(),
    });
    return this.http.delete<__model.DeleteResponse>(`/${pathParams.appId}/Settings/${pathParams.id}`, {headers: headerParams});
  }
}
