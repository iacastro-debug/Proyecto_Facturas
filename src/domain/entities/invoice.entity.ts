export interface IInvoice {
  id: string;
  name: string;
  ruc: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  status: string;
  created_at: Date;
}

export class Invoice implements IInvoice {
  constructor(
    public id: string,
    public name: string,
    public ruc: string,
    public email: string,
    public phone: string,
    public address: string,
    public city: string,
    public country: string,
    public status: string,
    public created_at: Date
  ) {}
}