import { InvoiceRepository } from '../domain/repositories/invoice.repository';

export class InvoiceController {
  constructor(private invoiceRepository: InvoiceRepository) {}

  // Usamos el tipo estándar 'any' para evitar depender de librerías externas
  public create = async (req: any, res: any): Promise<void> => {
    try {
      const newInvoice = await this.invoiceRepository.create(req.body);
      res.status(201).json(newInvoice);
    } catch (error) {
      res.status(500).json({ message: 'Error al crear la factura', error });
    }
  };

  public findAll = async (req: any, res: any): Promise<void> => {
    try {
      const invoices = await this.invoiceRepository.findAll();
      res.status(200).json(invoices);
    } catch (error) {
      res.status(500).json({ message: 'Error al listar las facturas', error });
    }
  };

  public findById = async (req: any, res: any): Promise<void> => {
    try {
      const { id } = req.params;
      const invoice = await this.invoiceRepository.findById(id);
      if (!invoice) {
        res.status(404).json({ message: 'Factura no encontrada' });
        return;
      }
      res.status(200).json(invoice);
    } catch (error) {
      res.status(500).json({ message: 'Error al consultar la factura', error });
    }
  };

  public update = async (req: any, res: any): Promise<void> => {
    try {
      const { id } = req.params;
      const updatedInvoice = await this.invoiceRepository.update(id, req.body);
      if (!updatedInvoice) {
        res.status(404).json({ message: 'Factura no encontrada para actualizar' });
        return;
      }
      res.status(200).json(updatedInvoice);
    } catch (error) {
      res.status(500).json({ message: 'Error al actualizar la factura', error });
    }
  };

  public delete = async (req: any, res: any): Promise<void> => {
    try {
      const { id } = req.params;
      const deleted = await this.invoiceRepository.delete(id);
      if (!deleted) {
        res.status(404).json({ message: 'Factura no encontrada' });
        return;
      }
      res.status(200).json({ message: 'Factura eliminada correctamente' });
    } catch (error) {
      res.status(500).json({ message: 'Error al eliminar la factura', error });
    }
  };
}