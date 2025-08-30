
export interface CompanyDetails {
    name: string;
    address: string;
    gstin: string;
    stateName: string;
    stateCode: string;
    contact: string;
    uam: string;
}

export interface BuyerDetails {
    id: string;
    name: string;
    address: string;
    gstin: string;
    stateName: string;
    stateCode: string;
    contact: string;
}

export interface LineItem {
  id: number;
  description: string;
  hsnSac: string;
  quantity: number;
  per: string;
  rate: number;
}

export interface BankDetails {
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    branch: string;
}

export interface AppSettings {
    company: CompanyDetails;
    bankDetails: BankDetails;
    termsAndConditions: string[];
}

export interface InvoiceDetails {
  buyer: Omit<BuyerDetails, 'id'>;
  invoiceNumber: string;
  date: string;
  modeOfPayment: string;
  despatchedThrough: string;
  destination: string;
  items: LineItem[];
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
}

export type FullInvoiceDetails = AppSettings & InvoiceDetails;
