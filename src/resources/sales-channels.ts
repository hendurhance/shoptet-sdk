import { BaseResource } from './base-resource.js';

export class SalesChannelsResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/sales-channels');
  }

  /** Get sales channel detail by GUID. */
  async get(guid: string): Promise<unknown> {
    return this.http.get(`/api/sales-channels/${encodeURIComponent(guid)}`);
  }

  /** Get sales channel detail by numeric ID. */
  async getById(id: number): Promise<unknown> {
    return this.http.get(`/api/sales-channels/id/${id}`);
  }
}
