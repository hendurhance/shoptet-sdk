import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { PaginationParams } from '../types/common.js';

export class MailingListsResource extends BaseResource {
  /** List e-mail distribution lists. */
  async list(): Promise<unknown> {
    return this.http.get('/api/mailing-lists');
  }

  /** Create a new e-mail distribution list. */
  async create(data: unknown): Promise<unknown> {
    return this.http.post('/api/mailing-lists', data);
  }

  /** List e-mails in a distribution list. */
  async listEmails(code: string, params: PaginationParams = {}): Promise<Paginator<unknown>> {
    return this.paginate(`/api/mailing-lists/${encodeURIComponent(code)}`, this.buildQuery(params), 'emails');
  }

  /** Add e-mail addresses to a distribution list. */
  async addEmails(code: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/mailing-lists/${encodeURIComponent(code)}`, data);
  }

  /** List last changes in a distribution list. */
  async listChanges(code: string, params: PaginationParams & { changeType?: string } = {}): Promise<Paginator<unknown>> {
    return this.paginate(`/api/mailing-lists/${encodeURIComponent(code)}/changes`, this.buildQuery(params), 'changes');
  }

  /** List unsubscribed e-mails. */
  async listUnsubscribed(params: PaginationParams = {}): Promise<Paginator<unknown>> {
    return this.paginate('/api/unsubscribed-emails', this.buildQuery(params), 'emails');
  }

  /** Add an unsubscribed e-mail. */
  async addUnsubscribed(data: unknown): Promise<unknown> {
    return this.http.post('/api/unsubscribed-emails', data);
  }
}
