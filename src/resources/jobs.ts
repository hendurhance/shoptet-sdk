import { BaseResource } from './base-resource.js';

export class JobsResource extends BaseResource {
  /** List all jobs. */
  async list(): Promise<unknown> {
    return this.http.get('/api/system/jobs');
  }

  /** Get the status of an async job. */
  async get(jobId: string): Promise<unknown> {
    return this.http.get(`/api/system/jobs/${encodeURIComponent(jobId)}`);
  }

  /**
   * Poll until a job completes, returning the final job result.
   * @param jobId The job ID returned from snapshot endpoints.
   * @param intervalMs Polling interval in milliseconds (default: 2000).
   * @param maxAttempts Maximum poll attempts (default: 150 = ~5 min with 2s interval).
   */
  async waitForJob(jobId: string, intervalMs = 2000, maxAttempts = 150): Promise<unknown> {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const job = (await this.get(jobId)) as Record<string, unknown>;
      const status = (job?.status ?? job?.jobStatus) as string | undefined;
      if (status === 'completed' || status === 'done') {
        return job;
      }
      if (status === 'failed' || status === 'error') {
        throw new Error(`Job ${jobId} failed: ${JSON.stringify(job)}`);
      }
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
    }
    throw new Error(`Job ${jobId} did not complete within ${maxAttempts} attempts`);
  }
}
