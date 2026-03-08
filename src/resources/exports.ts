import { BaseResource } from './base-resource.js';
import type { AsyncJob } from '../types/common.js';

export class ExportsResource extends BaseResource {
  /**
   * Export documents of a given type and format.
   * Returns an async job - use jobs.waitForJob() to poll for completion.
   * @param type Document type: invoice, proformaInvoice, creditNote, proofPayment, deliveryNote
   * @param format Output format: csvDetail, xlsDetail, pdf, isdoc, xmlPohodaCz, xmlPohodaSk, xmlMoneyS3CZ, xmlMoneyS3Sk, xlsxSummary, csvSummary
   * @param params Optional filter/include parameters
   */
  async export(
    type: string,
    format: string,
    params: Record<string, unknown> = {},
  ): Promise<AsyncJob> {
    return this.startJob(
      `/api/export/${encodeURIComponent(type)}/${encodeURIComponent(format)}`,
      params,
    );
  }
}
