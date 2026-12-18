import { CurrencyCode, CurrencyConfig, InvoiceData, InvoiceTotals } from '../types/invoice';

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: { code: 'INR', symbol: '₹', label: '₹ INR', locale: 'en-IN' },
  USD: { code: 'USD', symbol: '$', label: '$ USD', locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', label: '€ EUR', locale: 'de-DE' },
  GBP: { code: 'GBP', symbol: '£', label: '£ GBP', locale: 'en-GB' },
  AUD: { code: 'AUD', symbol: 'A$', label: 'A$ AUD', locale: 'en-AU' },
  CAD: { code: 'CAD', symbol: 'C$', label: 'C$ CAD', locale: 'en-CA' },
};

export const CURRENCY_LIST: CurrencyConfig[] = Object.values(CURRENCIES);

export const DOCUMENT_TITLE_PRESETS = [
  'INVOICE',
  'TAX INVOICE',
  'QUOTATION',
  'PROFORMA INVOICE',
  'RECEIPT',
];

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const config = CURRENCIES[currency] ?? CURRENCIES.USD;
  try {
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safeAmount);
  } catch {
    return `${config.symbol}${safeAmount.toFixed(2)}`;
  }
}

export function formatQuantity(qty: number): string {
  const safe = Number.isFinite(qty) ? qty : 0;
  if (Number.isInteger(safe)) {
    return safe.toString();
  }
  return parseFloat(safe.toFixed(2)).toString();
}

export function calculateInvoiceTotals(invoice: InvoiceData): InvoiceTotals {
  const subtotal = invoice.items.reduce((sum, item) => {
    const qty = Number.isFinite(item.quantity) && item.quantity >= 0 ? item.quantity : 0;
    const rate = Number.isFinite(item.rate) && item.rate >= 0 ? item.rate : 0;
    return sum + qty * rate;
  }, 0);

  let discountAmount = 0;
  if (invoice.discountEnabled) {
    const rawDiscount =
      Number.isFinite(invoice.discountValue) && invoice.discountValue > 0
        ? invoice.discountValue
        : 0;
    if (invoice.discountType === 'percent') {
      const clampedPct = Math.min(rawDiscount, 100);
      discountAmount = subtotal * (clampedPct / 100);
    } else {
      discountAmount = Math.min(rawDiscount, subtotal);
    }
  }

  const taxableAmount = Math.max(0, subtotal - discountAmount);

  let taxAmount = 0;
  if (invoice.taxEnabled) {
    const safeTaxRate =
      Number.isFinite(invoice.taxRate) && invoice.taxRate > 0 ? invoice.taxRate : 0;
    taxAmount = taxableAmount * (safeTaxRate / 100);
  }

  const shippingAmount =
    invoice.shippingEnabled && Number.isFinite(invoice.shippingAmount) && invoice.shippingAmount > 0
      ? invoice.shippingAmount
      : 0;

  const grandTotal = taxableAmount + taxAmount + shippingAmount;

  return {
    subtotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    shippingAmount,
    grandTotal,
  };
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function sanitizePdfFilename(invoiceNumber: string, clientName: string): string {
  const numPart = (invoiceNumber || '').trim().replace(/[^\w-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  const clientPart = (clientName || '').trim().replace(/[^\w\s-]+/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');

  if (numPart && clientPart) {
    return `${numPart}-${clientPart}`;
  }
  if (numPart) {
    return `invoice-${numPart}`;
  }
  if (clientPart) {
    return `invoice-${clientPart}`;
  }
  return 'invoice';
}

export function buildPdfDownloadFilename(invoiceNumber: string, clientName: string): string {
  return `${sanitizePdfFilename(invoiceNumber, clientName)}.pdf`;
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateIso(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function formatInvoiceNumber(seq: number, year = new Date().getFullYear()): string {
  const padded = String(Math.max(1, Math.floor(seq))).padStart(3, '0');
  return `INV-${year}-${padded}`;
}
