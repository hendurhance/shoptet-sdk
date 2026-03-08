import { BaseResource } from './base-resource.js';
import type {
  EshopInfo,
  EshopInfoParams,
  EshopDesign,
  EshopDocumentSettings,
  EshopCustomerFields,
} from '../types/eshop.js';

export class EshopResource extends BaseResource {
  /** Get eshop info. Use `include` for payment methods, shipping, image cuts, etc. */
  async getInfo(params: EshopInfoParams = {}): Promise<EshopInfo> {
    return this.http.get<EshopInfo>('/api/eshop', this.buildQuery(params));
  }

  /** Get eshop design settings. */
  async getDesign(): Promise<EshopDesign> {
    return this.http.get<EshopDesign>('/api/eshop/design');
  }

  /** Get eshop document settings. */
  async getDocumentSettings(): Promise<EshopDocumentSettings> {
    return this.http.get<EshopDocumentSettings>('/api/eshop/document-settings');
  }

  /** Get eshop mandatory customer fields. */
  async getCustomerFields(): Promise<EshopCustomerFields> {
    return this.http.get<EshopCustomerFields>('/api/eshop/customer-fields');
  }
}
