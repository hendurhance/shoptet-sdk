import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  Customer,
  CustomerListParams,
  CustomerDetailParams,
  CustomerChangesParams,
  CustomerSnapshotParams,
  CreateCustomerData,
  UpdateCustomerData,
  CustomerChange,
  CustomerGroup,
  CustomerAccount,
  CustomerDeliveryAddress,
  CreateCustomerDeliveryAddressData,
  UpdateCustomerDeliveryAddressData,
} from '../types/customers.js';

export class CustomersResource extends BaseResource {
  // ── List / Detail / Snapshot ──────────────────────────────────

  async list(params: CustomerListParams = {}): Promise<Paginator<Customer>> {
    return this.paginate<Customer>('/api/customers', this.buildQuery(params), 'customers');
  }

  async get(guid: string, params: CustomerDetailParams = {}): Promise<Customer> {
    return this.http.get<Customer>(`/api/customers/${encodeURIComponent(guid)}`, this.buildQuery(params));
  }

  async snapshot(params: CustomerSnapshotParams = {}): Promise<AsyncJob> {
    return this.startJob('/api/customers/snapshot', params);
  }

  // ── Create / Update / Delete ──────────────────────────────────

  async create(data: CreateCustomerData): Promise<Customer> {
    return this.http.post<Customer>('/api/customers', data);
  }

  async update(guid: string, data: UpdateCustomerData): Promise<Customer> {
    return this.http.patch<Customer>(`/api/customers/${encodeURIComponent(guid)}`, data);
  }

  async delete(guid: string): Promise<void> {
    await this.http.delete(`/api/customers/${encodeURIComponent(guid)}`);
  }

  // ── Changes ───────────────────────────────────────────────────

  async listChanges(params: CustomerChangesParams = {}): Promise<Paginator<CustomerChange>> {
    return this.paginate<CustomerChange>('/api/customers/changes', this.buildQuery(params), 'changes');
  }

  // ── Regions ───────────────────────────────────────────────────

  async listRegions(): Promise<unknown[]> {
    const data = await this.http.get<{ regions: unknown[] }>('/api/customers/regions');
    return data?.regions ?? [];
  }

  // ── Groups ────────────────────────────────────────────────────

  async listGroups(): Promise<CustomerGroup[]> {
    const data = await this.http.get<{ customerGroups: CustomerGroup[] }>('/api/customers/groups');
    return data?.customerGroups ?? [];
  }

  // ── Customer Accounts ─────────────────────────────────────────

  async listAccounts(guid: string): Promise<CustomerAccount[]> {
    const data = await this.http.get<{ accounts: CustomerAccount[] }>(
      `/api/customers/${encodeURIComponent(guid)}/accounts`,
    );
    return data?.accounts ?? [];
  }

  async getAccount(guid: string, accountGuid: string): Promise<CustomerAccount> {
    return this.http.get<CustomerAccount>(
      `/api/customers/${encodeURIComponent(guid)}/accounts/${encodeURIComponent(accountGuid)}`,
    );
  }

  async createAccount(guid: string, data: unknown): Promise<CustomerAccount> {
    return this.http.post<CustomerAccount>(`/api/customers/${encodeURIComponent(guid)}/accounts`, data);
  }

  async updateAccount(guid: string, accountGuid: string, data: unknown): Promise<CustomerAccount> {
    return this.http.patch<CustomerAccount>(
      `/api/customers/${encodeURIComponent(guid)}/accounts/${encodeURIComponent(accountGuid)}`,
      data,
    );
  }

  async deleteAccount(guid: string, accountGuid: string): Promise<void> {
    await this.http.delete(
      `/api/customers/${encodeURIComponent(guid)}/accounts/${encodeURIComponent(accountGuid)}`,
    );
  }

  // ── Delivery Addresses ────────────────────────────────────────

  async listDeliveryAddresses(guid: string): Promise<CustomerDeliveryAddress[]> {
    const data = await this.http.get<{ deliveryAddresses: CustomerDeliveryAddress[] }>(
      `/api/customers/${encodeURIComponent(guid)}/delivery-addresses`,
    );
    return data?.deliveryAddresses ?? [];
  }

  async getDeliveryAddress(guid: string, addressGuid: string): Promise<CustomerDeliveryAddress> {
    return this.http.get<CustomerDeliveryAddress>(
      `/api/customers/${encodeURIComponent(guid)}/delivery-addresses/${encodeURIComponent(addressGuid)}`,
    );
  }

  async addDeliveryAddress(guid: string, data: CreateCustomerDeliveryAddressData): Promise<CustomerDeliveryAddress> {
    return this.http.post<CustomerDeliveryAddress>(
      `/api/customers/${encodeURIComponent(guid)}/delivery-addresses`,
      data,
    );
  }

  async updateDeliveryAddress(
    guid: string,
    addressGuid: string,
    data: UpdateCustomerDeliveryAddressData,
  ): Promise<CustomerDeliveryAddress> {
    return this.http.patch<CustomerDeliveryAddress>(
      `/api/customers/${encodeURIComponent(guid)}/delivery-addresses/${encodeURIComponent(addressGuid)}`,
      data,
    );
  }

  async deleteDeliveryAddress(guid: string, addressGuid: string): Promise<void> {
    await this.http.delete(
      `/api/customers/${encodeURIComponent(guid)}/delivery-addresses/${encodeURIComponent(addressGuid)}`,
    );
  }

  // ── Remarks ───────────────────────────────────────────────────

  async listRemarks(guid: string): Promise<unknown[]> {
    const data = await this.http.get<{ remarks: unknown[] }>(
      `/api/customers/${encodeURIComponent(guid)}/remarks`,
    );
    return data?.remarks ?? [];
  }

  async getRemark(guid: string, remarkId: number): Promise<unknown> {
    return this.http.get(`/api/customers/${encodeURIComponent(guid)}/remarks/${remarkId}`);
  }

  async createRemark(guid: string, data: { text: string }): Promise<unknown> {
    return this.http.post(`/api/customers/${encodeURIComponent(guid)}/remarks`, data);
  }

  async updateRemark(guid: string, remarkId: number, data: { text: string }): Promise<unknown> {
    return this.http.patch(`/api/customers/${encodeURIComponent(guid)}/remarks/${remarkId}`, data);
  }

  async deleteRemark(guid: string, remarkId: number): Promise<void> {
    await this.http.delete(`/api/customers/${encodeURIComponent(guid)}/remarks/${remarkId}`);
  }
}
