export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AUD' | 'CAD';

export type BillingMode = 'hours' | 'qty';

export type DiscountType = 'percent' | 'flat';

export type ThemeMode = 'light' | 'dark';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
}

export interface BusinessProfile {
  name: string;
  logoDataUrl: string;
  address: string;
  email: string;
  phone: string;
  taxId: string;
  paymentDetails: string;
}

export interface SavedClient {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  taxId: string;
  updatedAt: string;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export interface InvoiceData {
  id: string;
  documentTitle: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  currency: CurrencyCode;
  billingMode: BillingMode;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientAddress: string;
  clientTaxId: string;
  items: InvoiceLineItem[];
  taxEnabled: boolean;
  taxLabel: string;
  taxRate: number;
  discountEnabled: boolean;
  discountType: DiscountType;
  discountValue: number;
  shippingEnabled: boolean;
  shippingAmount: number;
  notes: string;
  terms: string;
}

export interface InvoiceTotals {
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  taxAmount: number;
  shippingAmount: number;
  grandTotal: number;
}

export interface SavedInvoiceRecord {
  id: string;
  savedAt: string;
  updatedAt: string;
  totalAmount: number;
  currency: CurrencyCode;
  invoice: InvoiceData;
  businessSnapshot: BusinessProfile;
}

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  theme: ThemeMode;
  invoiceSequence: number;
  businessProfile: BusinessProfile;
  savedClients: SavedClient[];
  invoiceHistory: SavedInvoiceRecord[];
}

export type SeoTemplateCategory = 'profession' | 'country' | 'document' | 'default';

export interface SeoTemplateFaq {
  question: string;
  answer: string;
}

export interface SeoTemplateStep {
  title: string;
  description: string;
}

export interface SeoTemplateDefinition {
  slug: string;
  category: SeoTemplateCategory;
  directoryLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  nicheName: string;
  prefill: {
    documentTitle: string;
    currency: CurrencyCode;
    billingMode: BillingMode;
    taxEnabled: boolean;
    taxLabel: string;
    taxRate: number;
    notes: string;
    terms: string;
    items: Array<{
      description: string;
      quantity: number;
      rate: number;
    }>;
  };
  steps: [SeoTemplateStep, SeoTemplateStep, SeoTemplateStep];
  checklist: string[];
  faqs: SeoTemplateFaq[];
}
