import { BaseResource } from './base-resource.js';
import type { AsyncJob } from '../types/common.js';

export class FilesResource extends BaseResource {
  /** List uploaded files. */
  async list(): Promise<unknown> {
    return this.http.get('/api/system/files');
  }

  /** Batch file upload (async). Returns a job to poll. */
  async batchUpload(data: Record<string, unknown> = {}): Promise<AsyncJob> {
    return this.startJob('/api/system/files', data);
  }

  /** Upload a single file (synchronous). */
  async upload(data: unknown): Promise<unknown> {
    return this.http.post('/api/system/file', data);
  }
}
