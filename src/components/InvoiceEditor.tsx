import React, { useEffect, useRef, useState } from 'react';
import { Plus, Trash2, Upload, X, UserPlus, Check } from 'lucide-react';
import {
  BillingMode,
  BusinessProfile,
  CurrencyCode,
  DiscountType,
  InvoiceData,
  InvoiceLineItem,
  SavedClient,
} from '../types/invoice';
import {
  CURRENCY_LIST,
  DOCUMENT_TITLE_PRESETS,
  createId,
  formatCurrency,
} from '../utils/format';

interface InvoiceEditorProps {
  invoice: InvoiceData;
  business: BusinessProfile;
  savedClients: SavedClient[];
  onChangeInvoice: (updater: (prev: InvoiceData) => InvoiceData) => void;
  onChangeBusiness: (updater: (prev: BusinessProfile) => BusinessProfile) => void;
  onSaveClient: () => void;
  onSelectSavedClient: (clientId: string) => void;
  onDeleteSavedClient: (clientId: string) => void;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
  selectedClientId: string;
}

const MAX_LOGO_SIZE_BYTES = 1.5 * 1024 * 1024;
const ALLOWED_LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];

const inputClass =
  'w-full min-h-[44px] px-3 py-2 text-sm rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6] dark:bg-[#1B1F24] text-[#1E242B] dark:text-[#E6E8EB] placeholder-[#7B8490] dark:placeholder-[#6E7785] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7A78] dark:focus-visible:ring-[#4FA3A0] transition-colors';

const labelClass =
  'block text-xs font-medium text-[#4D5661] dark:text-[#9CA6B2] mb-1.5';

export const InvoiceEditor: React.FC<InvoiceEditorProps> = ({
  invoice,
  business,
  savedClients,
  onChangeInvoice,
  onChangeBusiness,
  onSaveClient,
  onSelectSavedClient,
  onDeleteSavedClient,
  onNotify,
  selectedClientId,
}) => {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const customTitleInputRef = useRef<HTMLInputElement>(null);
  const isPresetTitle = DOCUMENT_TITLE_PRESETS.includes(invoice.documentTitle);
  const [isCustomTitleOpen, setIsCustomTitleOpen] = useState<boolean>(() => !isPresetTitle);

  useEffect(() => {
    setIsCustomTitleOpen(!DOCUMENT_TITLE_PRESETS.includes(invoice.documentTitle));
  }, [invoice.id]);

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_LOGO_TYPES.includes(file.type)) {
      onNotify('Please upload a PNG, JPG, WebP, or SVG logo image.', 'error');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_LOGO_SIZE_BYTES) {
      onNotify('Logo image must be 1.5 MB or smaller for local storage.', 'error');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeBusiness((prev) => ({ ...prev, logoDataUrl: reader.result as string }));
        onNotify('Business logo saved locally.');
      }
    };
    reader.onerror = () => {
      onNotify('Could not read the selected image file.', 'error');
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleRemoveLogo = () => {
    onChangeBusiness((prev) => ({ ...prev, logoDataUrl: '' }));
  };

  const updateItem = (
    itemId: string,
    field: keyof InvoiceLineItem,
    value: string | number
  ) => {
    onChangeInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addItem = () => {
    onChangeInvoice((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: createId(),
          description: '',
          quantity: 1,
          rate: 0,
        },
      ],
    }));
  };

  const removeItem = (itemId: string) => {
    onChangeInvoice((prev) => {
      if (prev.items.length <= 1) {
        return {
          ...prev,
          items: [{ id: createId(), description: '', quantity: 1, rate: 0 }],
        };
      }
      return {
        ...prev,
        items: prev.items.filter((item) => item.id !== itemId),
      };
    });
  };

  const qtyColumnLabel = invoice.billingMode === 'hours' ? 'Hours' : 'Qty';
  const rateColumnLabel = invoice.billingMode === 'hours' ? 'Rate' : 'Price';

  const showCustomTitleInput = isCustomTitleOpen || !isPresetTitle;

  return (
    <div className="bg-white dark:bg-[#232931] border border-[#E5E3DD] dark:border-[#303742] rounded-xl p-5 sm:p-6 space-y-7">
      {/* Section 1: Document & Billing Controls */}
      <section aria-labelledby="editor-doc-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="editor-doc-heading"
            className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
          >
            Document & Billing
          </h2>

          {/* Billing Mode Segmented Toggle */}
          <div
            role="group"
            aria-label="Billing mode"
            className="inline-flex items-center p-1 rounded-lg bg-[#F3F1EC] dark:bg-[#1B1F24] border border-[#E5E3DD] dark:border-[#303742]"
          >
            <button
              type="button"
              onClick={() =>
                onChangeInvoice((prev) => ({ ...prev, billingMode: 'hours' as BillingMode }))
              }
              className={`min-h-[36px] px-3 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                invoice.billingMode === 'hours'
                  ? 'bg-white dark:bg-[#2C333D] text-[#1E242B] dark:text-[#E6E8EB] shadow-xs'
                  : 'text-[#5A6572] dark:text-[#9CA6B2] hover:text-[#1E242B] dark:hover:text-[#E6E8EB]'
              }`}
            >
              Hours × Rate
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeInvoice((prev) => ({ ...prev, billingMode: 'qty' as BillingMode }))
              }
              className={`min-h-[36px] px-3 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                invoice.billingMode === 'qty'
                  ? 'bg-white dark:bg-[#2C333D] text-[#1E242B] dark:text-[#E6E8EB] shadow-xs'
                  : 'text-[#5A6572] dark:text-[#9CA6B2] hover:text-[#1E242B] dark:hover:text-[#E6E8EB]'
              }`}
            >
              Qty × Price
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="doc-title-preset" className={labelClass}>
              Document Title
            </label>
            <select
              id="doc-title-preset"
              aria-label="Document title"
              value={showCustomTitleInput ? '__CUSTOM__' : invoice.documentTitle}
              onChange={(e) => {
                const val = e.target.value;
                if (val === '__CUSTOM__') {
                  setIsCustomTitleOpen(true);
                  window.requestAnimationFrame(() => customTitleInputRef.current?.focus());
                } else {
                  setIsCustomTitleOpen(false);
                  onChangeInvoice((prev) => ({ ...prev, documentTitle: val }));
                }
              }}
              className={inputClass}
            >
              <option value="INVOICE">INVOICE</option>
              <option value="TAX INVOICE">TAX INVOICE</option>
              <option value="PROFORMA INVOICE">PROFORMA INVOICE</option>
              <option value="QUOTATION">QUOTATION</option>
              <option value="RECEIPT">RECEIPT</option>
              <option value="__CUSTOM__">Custom...</option>
            </select>
            {showCustomTitleInput && (
              <input
                ref={customTitleInputRef}
                id="doc-title-input"
                type="text"
                aria-label="Custom document title"
                value={invoice.documentTitle}
                onChange={(e) =>
                  onChangeInvoice((prev) => ({ ...prev, documentTitle: e.target.value }))
                }
                placeholder="Enter custom document title"
                className={inputClass}
              />
            )}
          </div>

          <div>
            <label htmlFor="currency-select" className={labelClass}>
              Currency
            </label>
            <select
              id="currency-select"
              value={invoice.currency}
              onChange={(e) =>
                onChangeInvoice((prev) => ({
                  ...prev,
                  currency: e.target.value as CurrencyCode,
                }))
              }
              className={inputClass}
            >
              {CURRENCY_LIST.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="invoice-number" className={labelClass}>
              Invoice Number
            </label>
            <input
              id="invoice-number"
              type="text"
              value={invoice.invoiceNumber}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, invoiceNumber: e.target.value }))
              }
              placeholder="INV-2026-001"
              className={`${inputClass} font-mono-tabular`}
            />
          </div>
          <div>
            <label htmlFor="issue-date" className={labelClass}>
              Issue Date
            </label>
            <input
              id="issue-date"
              type="date"
              value={invoice.issueDate}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, issueDate: e.target.value }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="due-date" className={labelClass}>
              Due Date
            </label>
            <input
              id="due-date"
              type="date"
              value={invoice.dueDate}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, dueDate: e.target.value }))
              }
              className={inputClass}
            />
          </div>
        </div>
      </section>

      <hr className="border-[#E5E3DD] dark:border-[#303742]" />

      {/* Section 2: Your Business Details (Auto-Saved) */}
      <section aria-labelledby="editor-business-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="editor-business-heading"
            className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
          >
            From (Your Business)
          </h2>
          <span className="text-xs text-[#5A6572] dark:text-[#9CA6B2] inline-flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-[#2F7A78] dark:text-[#4FA3A0]" aria-hidden="true" />
            Auto-saved locally
          </span>
        </div>

        {/* Logo Upload */}
        <div className="flex flex-wrap items-center gap-4">
          {business.logoDataUrl ? (
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white p-1.5 flex items-center justify-center overflow-hidden">
                <img
                  src={business.logoDataUrl}
                  alt="Uploaded business logo"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] text-[#1E242B] dark:text-[#E6E8EB] hover:bg-[#F3F1EC] dark:hover:bg-[#2C333D] transition-colors whitespace-nowrap shrink-0"
                >
                  Change Logo
                </button>
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  aria-label="Remove logo"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#E5E3DD] dark:border-[#303742] text-[#5A6572] dark:text-[#9CA6B2] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              className="min-h-[44px] px-4 py-2 text-xs font-medium rounded-lg border border-dashed border-[#C9C5BC] dark:border-[#3E4756] text-[#4D5661] dark:text-[#9CA6B2] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] hover:text-[#1E242B] dark:hover:text-[#E6E8EB] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              Upload Business Logo (PNG, JPG, SVG · Max 1.5 MB)
            </button>
          )}
          <input
            ref={logoInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={handleLogoUpload}
            className="sr-only"
            aria-label="Upload business logo"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="biz-name" className={labelClass}>
              Business or Your Name
            </label>
            <input
              id="biz-name"
              type="text"
              value={business.name}
              onChange={(e) =>
                onChangeBusiness((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Acme Studio LLC"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="biz-tax-id" className={labelClass}>
              Tax ID / GSTIN / VAT / EIN (Optional)
            </label>
            <input
              id="biz-tax-id"
              type="text"
              value={business.taxId}
              onChange={(e) =>
                onChangeBusiness((prev) => ({ ...prev, taxId: e.target.value }))
              }
              placeholder="e.g., 27AABCU9603R1ZM or EIN 12-3456789"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="biz-email" className={labelClass}>
              Email
            </label>
            <input
              id="biz-email"
              type="email"
              value={business.email}
              onChange={(e) =>
                onChangeBusiness((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="billing@acmestudio.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="biz-phone" className={labelClass}>
              Phone
            </label>
            <input
              id="biz-phone"
              type="tel"
              value={business.phone}
              onChange={(e) =>
                onChangeBusiness((prev) => ({ ...prev, phone: e.target.value }))
              }
              placeholder="+1 (555) 234-5678"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="biz-address" className={labelClass}>
              Business Address
            </label>
            <textarea
              id="biz-address"
              rows={4}
              value={business.address}
              onChange={(e) =>
                onChangeBusiness((prev) => ({ ...prev, address: e.target.value }))
              }
              placeholder="410 Market Street, Suite 300&#10;San Francisco, CA 94105"
              className={`${inputClass} min-h-[112px] resize-y`}
            />
          </div>
          <div>
            <label htmlFor="biz-payment" className={labelClass}>
              Payment Details (Bank / UPI / PayPal)
            </label>
            <textarea
              id="biz-payment"
              rows={4}
              value={business.paymentDetails}
              onChange={(e) =>
                onChangeBusiness((prev) => ({ ...prev, paymentDetails: e.target.value }))
              }
              placeholder="Bank: Chase · Routing: 021000021 · Acct: 987654321&#10;or UPI: studio@okaxis"
              className={`${inputClass} min-h-[112px] resize-y`}
            />
          </div>
        </div>
      </section>

      <hr className="border-[#E5E3DD] dark:border-[#303742]" />

      {/* Section 3: Client Details */}
      <section aria-labelledby="editor-client-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="editor-client-heading"
            className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
          >
            Bill To (Client)
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {savedClients.length > 0 && (
              <div className="flex items-center gap-1.5">
                <select
                  aria-label="Load saved client"
                  value={selectedClientId}
                  onChange={(e) => onSelectSavedClient(e.target.value)}
                  className="min-h-[44px] max-w-[190px] px-2.5 py-1.5 text-xs rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6] dark:bg-[#1B1F24] text-[#1E242B] dark:text-[#E6E8EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7A78] dark:focus-visible:ring-[#4FA3A0]"
                >
                  <option value="">Load saved client...</option>
                  {savedClients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
                {selectedClientId && (
                  <button
                    type="button"
                    onClick={() => onDeleteSavedClient(selectedClientId)}
                    title="Delete selected saved client"
                    aria-label="Delete selected saved client"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#E5E3DD] dark:border-[#303742] text-[#5A6572] dark:text-[#9CA6B2] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={onSaveClient}
              className="min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg border border-[#2F7A78] dark:border-[#4FA3A0] text-[#2F7A78] dark:text-[#4FA3A0] hover:bg-[#2F7A78]/8 dark:hover:bg-[#4FA3A0]/12 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
              Save Client
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="client-name" className={labelClass}>
              Client / Company Name
            </label>
            <input
              id="client-name"
              type="text"
              value={invoice.clientName}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, clientName: e.target.value }))
              }
              placeholder="Northwind Traders Inc."
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="client-tax-id" className={labelClass}>
              Client Tax ID / GSTIN (Optional)
            </label>
            <input
              id="client-tax-id"
              type="text"
              value={invoice.clientTaxId}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, clientTaxId: e.target.value }))
              }
              placeholder="Client GSTIN / VAT / Tax ID"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="client-email" className={labelClass}>
              Client Email
            </label>
            <input
              id="client-email"
              type="email"
              value={invoice.clientEmail}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, clientEmail: e.target.value }))
              }
              placeholder="accounts@northwind.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="client-phone" className={labelClass}>
              Client Phone
            </label>
            <input
              id="client-phone"
              type="tel"
              value={invoice.clientPhone}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, clientPhone: e.target.value }))
              }
              placeholder="+1 (555) 987-6543"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="client-address" className={labelClass}>
            Client Billing Address
          </label>
          <textarea
            id="client-address"
            rows={2}
            value={invoice.clientAddress}
            onChange={(e) =>
              onChangeInvoice((prev) => ({ ...prev, clientAddress: e.target.value }))
            }
            placeholder="742 Evergreen Terrace&#10;Austin, TX 78701"
            className={`${inputClass} min-h-[72px] resize-y`}
          />
        </div>
      </section>

      <hr className="border-[#E5E3DD] dark:border-[#303742]" />

      {/* Section 4: Line Items */}
      <section aria-labelledby="editor-items-heading" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="editor-items-heading"
            className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
          >
            Line Items
          </h2>
          <span className="text-xs text-[#5A6572] dark:text-[#9CA6B2]">
            {invoice.items.length} {invoice.items.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {/* Desktop Column Labels */}
        <div className="hidden sm:grid sm:grid-cols-[minmax(0,1fr)_72px_92px_84px_32px] gap-2 px-1 text-xs font-medium text-[#5A6572] dark:text-[#9CA6B2]">
          <span>Description</span>
          <span className="text-right">{qtyColumnLabel}</span>
          <span className="text-right">{rateColumnLabel}</span>
          <span className="text-right">Amount</span>
          <span className="sr-only">Remove</span>
        </div>

        <div className="space-y-3">
          {invoice.items.map((item, idx) => {
            const lineAmount =
              (Number.isFinite(item.quantity) ? item.quantity : 0) *
              (Number.isFinite(item.rate) ? item.rate : 0);

            return (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_72px_92px_84px_32px] gap-2 items-start sm:items-center pb-3 sm:pb-0 border-b sm:border-b-0 border-[#E5E3DD] dark:border-[#303742] last:border-b-0"
              >
                <div>
                  <label className="sm:hidden block text-xs text-[#5A6572] dark:text-[#9CA6B2] mb-1">
                    Item {idx + 1} Description
                  </label>
                  <input
                    type="text"
                    aria-label={`Line item ${idx + 1} description`}
                    value={item.description}
                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                    placeholder="Service or product description"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 sm:contents gap-2.5">
                  <div>
                    <label className="sm:hidden block text-xs text-[#5A6572] dark:text-[#9CA6B2] mb-1">
                      {qtyColumnLabel}
                    </label>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      aria-label={`Line item ${idx + 1} ${qtyColumnLabel}`}
                      value={item.quantity === 0 ? '' : item.quantity}
                      onChange={(e) => {
                        const raw = e.target.value;
                        updateItem(
                          item.id,
                          'quantity',
                          raw === '' ? 0 : Math.max(0, parseFloat(raw) || 0)
                        );
                      }}
                      placeholder="1"
                      className={`${inputClass} sm:px-2 text-right font-mono-tabular`}
                    />
                  </div>

                  <div>
                    <label className="sm:hidden block text-xs text-[#5A6572] dark:text-[#9CA6B2] mb-1">
                      {rateColumnLabel}
                    </label>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      aria-label={`Line item ${idx + 1} ${rateColumnLabel}`}
                      value={item.rate === 0 ? '' : item.rate}
                      onChange={(e) => {
                        const raw = e.target.value;
                        updateItem(
                          item.id,
                          'rate',
                          raw === '' ? 0 : Math.max(0, parseFloat(raw) || 0)
                        );
                      }}
                      placeholder="0.00"
                      className={`${inputClass} sm:px-2 text-right font-mono-tabular`}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2">
                  <span className="sm:hidden text-xs text-[#5A6572] dark:text-[#9CA6B2]">
                    Line Total
                  </span>
                  <div className="text-xs sm:text-[13px] font-medium text-[#1E242B] dark:text-[#E6E8EB] font-mono-tabular sm:text-right truncate">
                    {formatCurrency(lineAmount, invoice.currency)}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove item ${idx + 1}`}
                    className="sm:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[#5A6572] dark:text-[#9CA6B2] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove item ${idx + 1}`}
                  className="hidden sm:inline-flex min-h-[44px] w-8 items-center justify-center rounded-lg text-[#5A6572] dark:text-[#9CA6B2] hover:text-red-600 dark:hover:text-red-400 hover:bg-[#F3F1EC] dark:hover:bg-[#2C333D] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={addItem}
          className="min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] text-[#2F7A78] dark:text-[#4FA3A0] hover:bg-[#FAF9F6] dark:hover:bg-[#1B1F24] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add Line Item
        </button>
      </section>

      <hr className="border-[#E5E3DD] dark:border-[#303742]" />

      {/* Section 5: Optional Tax, Discount & Shipping Toggles */}
      <section aria-labelledby="editor-adjustments-heading" className="space-y-4">
        <h2
          id="editor-adjustments-heading"
          className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
        >
          Tax, Discount & Shipping
        </h2>

        {/* Toggle Bar */}
        <div className="flex flex-wrap gap-3">
          <label className="min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6] dark:bg-[#1B1F24] inline-flex items-center gap-2.5 cursor-pointer select-none text-sm text-[#1E242B] dark:text-[#E6E8EB]">
            <input
              type="checkbox"
              checked={invoice.taxEnabled}
              onChange={(e) =>
                onChangeInvoice((prev) => ({
                  ...prev,
                  taxEnabled: e.target.checked,
                  taxRate: e.target.checked && prev.taxRate === 0 ? 18 : prev.taxRate,
                }))
              }
              className="w-4 h-4 accent-[#2F7A78] dark:accent-[#4FA3A0] rounded"
            />
            <span>Add Tax</span>
          </label>

          <label className="min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6] dark:bg-[#1B1F24] inline-flex items-center gap-2.5 cursor-pointer select-none text-sm text-[#1E242B] dark:text-[#E6E8EB]">
            <input
              type="checkbox"
              checked={invoice.discountEnabled}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, discountEnabled: e.target.checked }))
              }
              className="w-4 h-4 accent-[#2F7A78] dark:accent-[#4FA3A0] rounded"
            />
            <span>Add Discount</span>
          </label>

          <label className="min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6] dark:bg-[#1B1F24] inline-flex items-center gap-2.5 cursor-pointer select-none text-sm text-[#1E242B] dark:text-[#E6E8EB]">
            <input
              type="checkbox"
              checked={invoice.shippingEnabled}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, shippingEnabled: e.target.checked }))
              }
              className="w-4 h-4 accent-[#2F7A78] dark:accent-[#4FA3A0] rounded"
            />
            <span>Add Shipping</span>
          </label>
        </div>

        {/* Conditional Inputs */}
        {(invoice.taxEnabled || invoice.discountEnabled || invoice.shippingEnabled) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {invoice.taxEnabled && (
              <>
                <div>
                  <label htmlFor="tax-label" className={labelClass}>
                    Tax Label (e.g., GST, VAT, Sales Tax)
                  </label>
                  <input
                    id="tax-label"
                    type="text"
                    value={invoice.taxLabel}
                    onChange={(e) =>
                      onChangeInvoice((prev) => ({ ...prev, taxLabel: e.target.value }))
                    }
                    placeholder="Tax"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="tax-rate" className={labelClass}>
                    Tax Rate (%)
                  </label>
                  <input
                    id="tax-rate"
                    type="number"
                    step="any"
                    min="0"
                    max="100"
                    value={invoice.taxRate === 0 ? '' : invoice.taxRate}
                    onChange={(e) =>
                      onChangeInvoice((prev) => ({
                        ...prev,
                        taxRate: Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)),
                      }))
                    }
                    placeholder="18"
                    className={`${inputClass} font-mono-tabular`}
                  />
                </div>
              </>
            )}

            {invoice.discountEnabled && (
              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className={labelClass}>Discount Type</span>
                  <div className="inline-flex w-full p-1 rounded-lg bg-[#F3F1EC] dark:bg-[#1B1F24] border border-[#E5E3DD] dark:border-[#303742]">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeInvoice((prev) => ({
                          ...prev,
                          discountType: 'percent' as DiscountType,
                        }))
                      }
                      className={`flex-1 min-h-[36px] px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                        invoice.discountType === 'percent'
                          ? 'bg-white dark:bg-[#2C333D] text-[#1E242B] dark:text-[#E6E8EB]'
                          : 'text-[#5A6572] dark:text-[#9CA6B2]'
                      }`}
                    >
                      Percentage (%)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeInvoice((prev) => ({
                          ...prev,
                          discountType: 'flat' as DiscountType,
                        }))
                      }
                      className={`flex-1 min-h-[36px] px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                        invoice.discountType === 'flat'
                          ? 'bg-white dark:bg-[#2C333D] text-[#1E242B] dark:text-[#E6E8EB]'
                          : 'text-[#5A6572] dark:text-[#9CA6B2]'
                      }`}
                    >
                      Flat Amount
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="discount-value" className={labelClass}>
                    {invoice.discountType === 'percent' ? 'Discount (%)' : 'Discount Amount'}
                  </label>
                  <input
                    id="discount-value"
                    type="number"
                    step="any"
                    min="0"
                    value={invoice.discountValue === 0 ? '' : invoice.discountValue}
                    onChange={(e) =>
                      onChangeInvoice((prev) => ({
                        ...prev,
                        discountValue: Math.max(0, parseFloat(e.target.value) || 0),
                      }))
                    }
                    placeholder={invoice.discountType === 'percent' ? '10' : '50.00'}
                    className={`${inputClass} font-mono-tabular`}
                  />
                </div>
              </div>
            )}

            {invoice.shippingEnabled && (
              <div>
                <label htmlFor="shipping-amount" className={labelClass}>
                  Shipping / Handling Amount
                </label>
                <input
                  id="shipping-amount"
                  type="number"
                  step="any"
                  min="0"
                  value={invoice.shippingAmount === 0 ? '' : invoice.shippingAmount}
                  onChange={(e) =>
                    onChangeInvoice((prev) => ({
                      ...prev,
                      shippingAmount: Math.max(0, parseFloat(e.target.value) || 0),
                    }))
                  }
                  placeholder="25.00"
                  className={`${inputClass} font-mono-tabular`}
                />
              </div>
            )}
          </div>
        )}
      </section>

      <hr className="border-[#E5E3DD] dark:border-[#303742]" />

      {/* Section 6: Notes & Terms */}
      <section aria-labelledby="editor-notes-heading" className="space-y-4">
        <h2
          id="editor-notes-heading"
          className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
        >
          Notes & Payment Terms
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="invoice-notes" className={labelClass}>
              Notes
            </label>
            <textarea
              id="invoice-notes"
              rows={3}
              value={invoice.notes}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="Thank you for your business."
              className={`${inputClass} min-h-[84px] resize-y`}
            />
          </div>
          <div>
            <label htmlFor="invoice-terms" className={labelClass}>
              Terms & Conditions
            </label>
            <textarea
              id="invoice-terms"
              rows={3}
              value={invoice.terms}
              onChange={(e) =>
                onChangeInvoice((prev) => ({ ...prev, terms: e.target.value }))
              }
              placeholder="Payment due within 14 days."
              className={`${inputClass} min-h-[84px] resize-y`}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
