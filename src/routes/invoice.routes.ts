import { InvoiceController } from '../controllers/invoice.controller';
import { MemoryInvoiceRepository } from '../infrastructure/memory-invoice.repository';

// Inicializamos los componentes bajo el patrón DDD
const invoiceRepository = new MemoryInvoiceRepository();
const invoiceController = new InvoiceController(invoiceRepository);

// Estructura de rutas limpias mapeadas al controlador (MVC)
export const invoiceRoutes = {
  'POST /api/invoices': invoiceController.create,
  'GET /api/invoices': invoiceController.findAll,
  'GET /api/invoices/:id': invoiceController.findById,
  'PUT /api/invoices/:id': invoiceController.update,
  'DELETE /api/invoices/:id': invoiceController.delete,
};