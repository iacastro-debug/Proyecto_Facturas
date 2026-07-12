import { Invoice } from '../entities/invoice.entity';

export interface InvoiceRepository {
  create(invoice: Omit<Invoice, 'id' | 'created_at'>): Promise<Invoice>;
  update(id: string, invoice: Partial<Invoice>): Promise<Invoice | null>;
  findById(id: string): Promise<Invoice | null>;
  delete(id: string): Promise<boolean>;
  findAll(): Promise<Invoice[]>;
}