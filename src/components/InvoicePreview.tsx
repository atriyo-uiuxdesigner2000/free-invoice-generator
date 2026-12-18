import React from 'react';
import { BusinessProfile, InvoiceData } from '../types/invoice';
import {
  calculateInvoiceTotals,
  formatCurrency,
  formatDisplayDate,
  formatQuantity,
} from '../utils/format';

interface InvoicePreviewProps {
  invoice: InvoiceData;
  business: BusinessProfile;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice, business }) => {
  const totals = calculateInvoiceTotals(invoice);
  const qtyHeader = invoice.billingMode === 'hours' ? 'Hours' : 'Qty';
  const rateHeader = invoice.billingMode === 'hours' ? 'Rate' : 'Price';
  const hasFromDetails =
    business.name ||
    business.address ||
    business.email ||
    business.phone ||
    business.taxId;
  const hasBillToDetails =
    invoice.clientName ||
    invoice.clientAddress ||
    invoice.clientEmail ||
    invoice.clientPhone ||
    invoice.clientTaxId;

  return (
    <div
      id="invoice-print-sheet"
      className="bg-white text-[#1E242B] border border-[#E5E3DD] dark:border-[#303742] rounded-xl shadow-xs p-6 sm:p-9 lg:p-10 w-full min-h-[720px] flex flex-col justify-between"
    >
      <div>
        {/* Top Header: Business Logo + Name (Left) & Document Title + Meta (Right) */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-7 border-b border-[#E5E7EB]">
          <div className="space-y-2.5 max-w-xs">
            {business.logoDataUrl && (
              <img
                src={business.logoDataUrl}
                alt={business.name ? `${business.name} logo` : 'Business logo'}
                className="max-h-14 max-w-[180px] object-contain"
              />
            )}
            <div>
              <div className="font-display text-lg font-semibold text-[#1E242B]">
                {business.name || 'Your Business Name'}
              </div>
              {business.taxId && (
                <div className="text-xs text-[#4B5563] mt-0.5 font-mono-tabular">
                  Tax ID: {business.taxId}
                </div>
              )}
              {business.address && (
                <div className="text-xs text-[#4B5563] whitespace-pre-line mt-1 leading-relaxed">
                  {business.address}
                </div>
              )}
              {(business.email || business.phone) && (
                <div className="text-xs text-[#4B5563] mt-1 space-y-0.5">
                  {business.email && <div>{business.email}</div>}
                  {business.phone && <div>{business.phone}</div>}
                </div>
              )}
              {!hasFromDetails && (
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Add your business details in the editor
                </p>
              )}
            </div>
          </div>

          <div className="sm:text-right space-y-3">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1E242B]">
              {invoice.documentTitle || 'INVOICE'}
            </div>
            <dl className="text-xs space-y-1.5 sm:ml-auto">
              <div className="flex sm:justify-end gap-4">
                <dt className="text-[#6B7280] font-medium">Number</dt>
                <dd className="font-mono-tabular font-semibold text-[#1E242B] min-w-[105px]">
                  {invoice.invoiceNumber || '—'}
                </dd>
              </div>
              <div className="flex sm:justify-end gap-4">
                <dt className="text-[#6B7280] font-medium">Issue Date</dt>
                <dd className="font-mono-tabular text-[#1E242B] min-w-[105px]">
                  {formatDisplayDate(invoice.issueDate)}
                </dd>
              </div>
              <div className="flex sm:justify-end gap-4">
                <dt className="text-[#6B7280] font-medium">Due Date</dt>
                <dd className="font-mono-tabular text-[#1E242B] min-w-[105px]">
                  {formatDisplayDate(invoice.dueDate)}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bill To & Amount Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-6 py-6 border-b border-[#E5E7EB]">
          <div>
            <div className="text-xs font-semibold text-[#6B7280] mb-1.5">
              Bill To
            </div>
            <div className="text-sm font-semibold text-[#1E242B]">
              {invoice.clientName || 'Client Name'}
            </div>
            {invoice.clientTaxId && (
              <div className="text-xs text-[#4B5563] mt-0.5 font-mono-tabular">
                Tax ID: {invoice.clientTaxId}
              </div>
            )}
            {invoice.clientAddress && (
              <div className="text-xs text-[#4B5563] whitespace-pre-line mt-1 leading-relaxed">
                {invoice.clientAddress}
              </div>
            )}
            {(invoice.clientEmail || invoice.clientPhone) && (
              <div className="text-xs text-[#4B5563] mt-1 space-y-0.5">
                {invoice.clientEmail && <div>{invoice.clientEmail}</div>}
                {invoice.clientPhone && <div>{invoice.clientPhone}</div>}
              </div>
            )}
            {!hasBillToDetails && (
              <p className="text-xs text-[#9CA3AF] mt-1">
                Enter client billing information
              </p>
            )}
          </div>

          <div className="sm:text-right flex flex-col justify-center">
            <div className="text-xs font-medium text-[#6B7280]">
              Amount Due ({invoice.currency})
            </div>
            <div className="text-2xl font-bold font-mono-tabular text-[#2F7A78] mt-0.5">
              {formatCurrency(totals.grandTotal, invoice.currency)}
            </div>
          </div>
        </div>

        {/* Itemized Line Items Table */}
        <div className="py-6">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#D1D5DB] text-xs font-semibold text-[#4B5563]">
                <th className="py-2.5 pr-3">Description</th>
                <th className="py-2.5 px-2 text-right w-16">{qtyHeader}</th>
                <th className="py-2.5 px-2 text-right w-24">{rateHeader}</th>
                <th className="py-2.5 pl-2 text-right w-28">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] text-xs sm:text-[13px]">
              {invoice.items.map((item) => {
                const qty = Number.isFinite(item.quantity) ? item.quantity : 0;
                const rate = Number.isFinite(item.rate) ? item.rate : 0;
                const lineTotal = qty * rate;
                return (
                  <tr key={item.id} className="print-avoid-break">
                    <td className="py-3 pr-3 text-[#1E242B] align-top">
                      {item.description || (
                        <span className="text-[#9CA3AF]">Line item description</span>
                      )}
                    </td>
                    <td className="py-3 px-2 text-right font-mono-tabular text-[#374151] align-top">
                      {formatQuantity(qty)}
                    </td>
                    <td className="py-3 px-2 text-right font-mono-tabular text-[#374151] align-top">
                      {formatCurrency(rate, invoice.currency)}
                    </td>
                    <td className="py-3 pl-2 text-right font-mono-tabular font-medium text-[#1E242B] align-top">
                      {formatCurrency(lineTotal, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Totals Breakdown */}
        <div className="flex justify-end pt-2 pb-6 print-avoid-break">
          <dl className="w-full sm:w-72 space-y-2 text-xs sm:text-[13px]">
            <div className="flex items-center justify-between py-1">
              <dt className="text-[#4B5563]">Subtotal</dt>
              <dd className="font-mono-tabular font-medium text-[#1E242B]">
                {formatCurrency(totals.subtotal, invoice.currency)}
              </dd>
            </div>

            {invoice.discountEnabled && totals.discountAmount > 0 && (
              <div className="flex items-center justify-between py-1">
                <dt className="text-[#4B5563]">
                  Discount
                  {invoice.discountType === 'percent'
                    ? ` (${formatQuantity(invoice.discountValue)}%)`
                    : ''}
                </dt>
                <dd className="font-mono-tabular text-[#1E242B]">
                  −{formatCurrency(totals.discountAmount, invoice.currency)}
                </dd>
              </div>
            )}

            {invoice.taxEnabled && (
              <div className="flex items-center justify-between py-1">
                <dt className="text-[#4B5563]">
                  {invoice.taxLabel || 'Tax'} ({formatQuantity(invoice.taxRate)}%)
                </dt>
                <dd className="font-mono-tabular text-[#1E242B]">
                  {formatCurrency(totals.taxAmount, invoice.currency)}
                </dd>
              </div>
            )}

            {invoice.shippingEnabled && totals.shippingAmount > 0 && (
              <div className="flex items-center justify-between py-1">
                <dt className="text-[#4B5563]">Shipping</dt>
                <dd className="font-mono-tabular text-[#1E242B]">
                  {formatCurrency(totals.shippingAmount, invoice.currency)}
                </dd>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 mt-2 border-t-2 border-[#1E242B]">
              <dt className="text-sm font-bold text-[#1E242B]">Total Due</dt>
              <dd className="text-base font-bold font-mono-tabular text-[#1E242B]">
                {formatCurrency(totals.grandTotal, invoice.currency)}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Footer: Payment Details, Notes & Terms (Zero Watermark) */}
      {(business.paymentDetails || invoice.notes || invoice.terms) && (
        <div className="pt-6 border-t border-[#E5E7EB] space-y-4 text-xs text-[#4B5563] print-avoid-break">
          {business.paymentDetails && (
            <div>
              <div className="font-semibold text-[#1E242B] mb-1">
                Payment Instructions
              </div>
              <div className="whitespace-pre-line leading-relaxed font-mono-tabular text-[11.5px]">
                {business.paymentDetails}
              </div>
            </div>
          )}

          {(invoice.notes || invoice.terms) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {invoice.notes && (
                <div>
                  <div className="font-semibold text-[#1E242B] mb-1">Notes</div>
                  <div className="whitespace-pre-line leading-relaxed">
                    {invoice.notes}
                  </div>
                </div>
              )}
              {invoice.terms && (
                <div>
                  <div className="font-semibold text-[#1E242B] mb-1">Terms</div>
                  <div className="whitespace-pre-line leading-relaxed">
                    {invoice.terms}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
