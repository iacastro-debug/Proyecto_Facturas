import { Invoice } from '../domain/entities/invoice.entity';
import { InvoiceRepository } from '../domain/repositories/invoice.repository';

export class MemoryInvoiceRepository implements InvoiceRepository {
  // Base de datos simulada en memoria
  private invoices: Invoice[] = [];

  async create(invoiceData: Omit<Invoice, 'id' | 'created_at'>): Promise<Invoice> {
    const newInvoice: Invoice = {
      id: Math.random().toString(36).substr(2, 9), // Genera un ID aleatorio
      ...invoiceData,
      created_at: new Date()
    };
    this.invoices.push(newInvoice);
    return newInvoice;
  }

  async findAll(): Promise<Invoice[]> {
    return this.invoices;
  }

  async findById(id: string): Promise<Invoice | null> {
    const invoice = this.invoices.find(inv => inv.id === id);
    return invoice || null;
  }

  async update(id: string, data: Partial<Invoice>): Promise<Invoice | null> {
    const index = this.invoices.findIndex(inv => inv.id === id);
    if (index === -1) return null;

    this.invoices[index] = { ...this.invoices[index], ...data };
    return this.invoices[index];
  }

  async delete(id: string): Promise<boolean> {
    const index = this.invoices.findIndex(inv => inv.id === id);
    if (index === -1) return false;

    this.invoices.splice(index, 1);
    return true;
  }
}