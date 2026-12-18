import React, { useCallback, useEffect, useState } from 'react';
import {
  Download,
  FilePlus2,
  History,
  Moon,
  Printer,
  Save,
  Sun,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  BusinessProfile,
  InvoiceData,
  SavedClient,
  SavedInvoiceRecord,
  SeoTemplateDefinition,
  ThemeMode,
} from './types/invoice';
import {
  calculateInvoiceTotals,
  createId,
  formatInvoiceNumber,
  getOffsetDateIso,
  getTodayIso,
  sanitizePdfFilename,
} from './utils/format';
import {
  createBackupPayload,
  loadBusinessProfile,
  loadInvoiceHistory,
  loadInvoiceSequence,
  loadSavedClients,
  loadTheme,
  parseAndValidateBackup,
  saveBusinessProfile,
  saveInvoiceHistory,
  saveInvoiceSequence,
  saveSavedClients,
  saveTheme,
} from './utils/storage';
import { getTemplateForPath } from './data/seoTemplates';
import { applyTemplateSeoMetadata } from './utils/seo';
import { generateInvoicePdf } from './utils/pdfGenerator';
import { InvoiceEditor } from './components/InvoiceEditor';
import { InvoicePreview } from './components/InvoicePreview';
import { HistoryDrawer } from './components/HistoryDrawer';
import { SeoContentSection } from './components/SeoContentSection';
import { FooterDirectory } from './components/FooterDirectory';

interface ToastState {
  id: number;
  message: string;
  variant: 'success' | 'error';
}

function createInvoiceFromTemplate(
  template: SeoTemplateDefinition,
  sequence: number
): InvoiceData {
  return {
    id: createId(),
    documentTitle: template.prefill.documentTitle,
    invoiceNumber: formatInvoiceNumber(sequence),
    issueDate: getTodayIso(),
    dueDate: getOffsetDateIso(14),
    currency: template.prefill.currency,
    billingMode: template.prefill.billingMode,
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientAddress: '',
    clientTaxId: '',
    items: template.prefill.items.map((item) => ({
      id: createId(),
      description: item.description,
      quantity: item.quantity,
      rate: item.rate,
    })),
    taxEnabled: template.prefill.taxEnabled,
    taxLabel: template.prefill.taxLabel,
    taxRate: template.prefill.taxRate,
    discountEnabled: false,
    discountType: 'percent',
    discountValue: 0,
    shippingEnabled: false,
    shippingAmount: 0,
    notes: template.prefill.notes,
    terms: template.prefill.terms,
  };
}

export default function App() {
  const initialRoute = getTemplateForPath(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [activeTemplate, setActiveTemplate] = useState<SeoTemplateDefinition>(
    initialRoute.template
  );
  const [invoiceSequence, setInvoiceSequence] = useState<number>(() =>
    loadInvoiceSequence()
  );
  const [business, setBusiness] = useState<BusinessProfile>(() =>
    loadBusinessProfile()
  );
  const [savedClients, setSavedClients] = useState<SavedClient[]>(() =>
    loadSavedClients()
  );
  const [historyRecords, setHistoryRecords] = useState<SavedInvoiceRecord[]>(() =>
    loadInvoiceHistory()
  );
  const [invoice, setInvoice] = useState<InvoiceData>(() =>
    createInvoiceFromTemplate(initialRoute.template, loadInvoiceSequence())
  );
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback(
    (message: string, variant: 'success' | 'error' = 'success') => {
      setToast({ id: Date.now(), message, variant });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Normalize unknown paths to "/" on initial load
  useEffect(() => {
    if (!initialRoute.matched && window.location.pathname !== '/') {
      window.history.replaceState({}, '', '/');
    }
  }, [initialRoute.matched]);

  // Apply dynamic SEO title, meta description, canonical, and JSON-LD
  useEffect(() => {
    applyTemplateSeoMetadata(activeTemplate);
  }, [activeTemplate]);

  // Persist Business Profile automatically
  useEffect(() => {
    saveBusinessProfile(business);
  }, [business]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const { template, matched } = getTemplateForPath(window.location.pathname);
      if (!matched && window.location.pathname !== '/') {
        window.history.replaceState({}, '', '/');
      }
      setActiveTemplate(template);
      setInvoice(createInvoiceFromTemplate(template, invoiceSequence));
      setSelectedClientId('');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [invoiceSequence]);

  const navigateToPath = useCallback(
    (path: string) => {
      const normalizedTarget = path || '/';
      if (window.location.pathname !== normalizedTarget) {
        window.history.pushState({}, '', normalizedTarget);
      }
      const { template } = getTemplateForPath(normalizedTarget);
      setActiveTemplate(template);
      setInvoice(createInvoiceFromTemplate(template, invoiceSequence));
      setSelectedClientId('');
      setMobileTab('edit');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [invoiceSequence]
  );

  const handleDownloadPdf = useCallback(async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateInvoicePdf(invoice, business);
      showToast('PDF downloaded!');
    } catch {
      showToast('Could not generate PDF. Please try again.', 'error');
    } finally {
      setIsGeneratingPdf(false);
    }
  }, [business, invoice, isGeneratingPdf, showToast]);

  const handlePrintInvoice = useCallback(() => {
    const originalTitle = document.title;
    const pdfFilename = sanitizePdfFilename(
      invoice.invoiceNumber,
      invoice.clientName
    );
    document.title = pdfFilename;

    let restored = false;
    const restoreTitle = () => {
      if (restored) return;
      restored = true;
      document.title = originalTitle;
      window.removeEventListener('afterprint', restoreTitle);
    };

    window.addEventListener('afterprint', restoreTitle);
    window.print();
    window.setTimeout(restoreTitle, 1500);
  }, [invoice.invoiceNumber, invoice.clientName]);

  const handleNewInvoice = () => {
    const nextSeq = invoiceSequence + 1;
    setInvoiceSequence(nextSeq);
    saveInvoiceSequence(nextSeq);
    setInvoice(createInvoiceFromTemplate(activeTemplate, nextSeq));
    setSelectedClientId('');
    showToast(`Started ${formatInvoiceNumber(nextSeq)}.`);
  };

  const handleSaveClient = () => {
    const trimmedName = invoice.clientName.trim();
    if (!trimmedName) {
      showToast('Enter a client name before saving.', 'error');
      return;
    }

    const existing = savedClients.find(
      (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
    );

    const updatedClient: SavedClient = {
      id: existing ? existing.id : createId(),
      name: trimmedName,
      email: invoice.clientEmail.trim(),
      phone: invoice.clientPhone.trim(),
      address: invoice.clientAddress.trim(),
      taxId: invoice.clientTaxId.trim(),
      updatedAt: new Date().toISOString(),
    };

    const nextClients = existing
      ? savedClients.map((c) => (c.id === existing.id ? updatedClient : c))
      : [updatedClient, ...savedClients];

    setSavedClients(nextClients);
    saveSavedClients(nextClients);
    setSelectedClientId(updatedClient.id);
    showToast(
      existing ? `Updated "${trimmedName}".` : `Saved client "${trimmedName}".`
    );
  };

  const handleSelectSavedClient = (clientId: string) => {
    setSelectedClientId(clientId);
    if (!clientId) return;
    const client = savedClients.find((c) => c.id === clientId);
    if (!client) return;
    setInvoice((prev) => ({
      ...prev,
      clientName: client.name,
      clientEmail: client.email,
      clientPhone: client.phone,
      clientAddress: client.address,
      clientTaxId: client.taxId,
    }));
  };

  const handleDeleteSavedClient = (clientId: string) => {
    const target = savedClients.find((c) => c.id === clientId);
    const nextClients = savedClients.filter((c) => c.id !== clientId);
    setSavedClients(nextClients);
    saveSavedClients(nextClients);
    if (selectedClientId === clientId) {
      setSelectedClientId('');
    }
    if (target) {
      showToast(`Removed saved client "${target.name}".`);
    }
  };

  const handleSaveToHistory = () => {
    const totals = calculateInvoiceTotals(invoice);
    const now = new Date().toISOString();
    const existingIndex = historyRecords.findIndex((r) => r.id === invoice.id);

    const record: SavedInvoiceRecord = {
      id: invoice.id,
      savedAt:
        existingIndex >= 0 ? historyRecords[existingIndex].savedAt : now,
      updatedAt: now,
      totalAmount: totals.grandTotal,
      currency: invoice.currency,
      invoice: {
        ...invoice,
        items: invoice.items.map((item) => ({ ...item })),
      },
      businessSnapshot: { ...business },
    };

    const nextHistory =
      existingIndex >= 0
        ? historyRecords.map((r, i) => (i === existingIndex ? record : r))
        : [record, ...historyRecords];

    setHistoryRecords(nextHistory);
    saveInvoiceHistory(nextHistory);
    showToast(`Saved ${invoice.invoiceNumber || 'invoice'} to local history.`);
  };

  const handleLoadRecord = (record: SavedInvoiceRecord) => {
    setInvoice({
      ...record.invoice,
      items: record.invoice.items.map((item) => ({ ...item })),
    });
    setSelectedClientId('');
    setIsHistoryOpen(false);
    setMobileTab('edit');
    showToast(`Loaded ${record.invoice.invoiceNumber || 'invoice'}.`);
  };

  const handleDuplicateRecord = (record: SavedInvoiceRecord) => {
    const nextSeq = invoiceSequence + 1;
    setInvoiceSequence(nextSeq);
    saveInvoiceSequence(nextSeq);
    const nextNumber = formatInvoiceNumber(nextSeq);

    setInvoice({
      ...record.invoice,
      id: createId(),
      invoiceNumber: nextNumber,
      issueDate: getTodayIso(),
      dueDate: getOffsetDateIso(14),
      items: record.invoice.items.map((item) => ({
        ...item,
        id: createId(),
      })),
    });
    setSelectedClientId('');
    setIsHistoryOpen(false);
    setMobileTab('edit');
    showToast(`Duplicated as ${nextNumber}.`);
  };

  const handleDeleteRecord = (id: string) => {
    const nextHistory = historyRecords.filter((r) => r.id !== id);
    setHistoryRecords(nextHistory);
    saveInvoiceHistory(nextHistory);
    showToast('Deleted invoice from history.');
  };

  const handleExportBackup = () => {
    const payload = createBackupPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `clearbill-backup-${getTodayIso()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded.');
  };

  const handleImportBackupFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        showToast('Could not read the selected file.', 'error');
        return;
      }
      const result = parseAndValidateBackup(reader.result);
      if (!result.ok || !result.data) {
        showToast(result.error || 'Invalid backup file.', 'error');
        return;
      }
      const data = result.data;
      setBusiness(data.businessProfile);
      setSavedClients(data.savedClients);
      setHistoryRecords(data.invoiceHistory);
      setInvoiceSequence(data.invoiceSequence);
      setTheme(data.theme);

      saveBusinessProfile(data.businessProfile);
      saveSavedClients(data.savedClients);
      saveInvoiceHistory(data.invoiceHistory);
      saveInvoiceSequence(data.invoiceSequence);
      saveTheme(data.theme);

      showToast(
        `Restored ${data.savedClients.length} clients and ${data.invoiceHistory.length} invoices.`
      );
    };
    reader.onerror = () => {
      showToast('Failed to read backup file.', 'error');
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] dark:bg-[#1B1F24] text-[#1E242B] dark:text-[#E6E8EB]">
      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="no-print border-b border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6]/95 dark:bg-[#1B1F24]/95 min-[900px]:sticky min-[900px]:top-0 z-30 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                return;
              }
              e.preventDefault();
              navigateToPath('/');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#1E242B] dark:text-[#E6E8EB] whitespace-nowrap shrink-0"
          >
            ClearBill
          </a>

          {/* Zone 2: Concise Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4D5661] dark:text-[#9CA6B2]"
          >
            <a
              href="#templates"
              className="hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Templates
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#checklist"
              className="hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Checklist
            </a>
            <a
              href="#faq"
              className="hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg bg-[#2F7A78] hover:bg-[#266563] dark:bg-[#4FA3A0] dark:hover:bg-[#5EB3B0] disabled:opacity-60 text-white dark:text-[#14181D] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{isGeneratingPdf ? 'Generating...' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Header + Subtle Trust Bar */}
        <section className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-5 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-medium text-[#5A6572] dark:text-[#9CA6B2]">
                100% Free • No Watermark • Saved Locally in Your Browser
              </p>
              <h1
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E242B] dark:text-[#E6E8EB]"
                style={{ textWrap: 'balance' }}
              >
                {activeTemplate.h1}
              </h1>
              <p className="text-sm sm:text-base text-[#5A6572] dark:text-[#9CA6B2] leading-relaxed">
                {activeTemplate.subtitle}
              </p>
            </div>

            {/* Workspace Utility Actions */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleNewInvoice}
                className="min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <FilePlus2 className="w-4 h-4 text-[#2F7A78] dark:text-[#4FA3A0]" aria-hidden="true" />
                <span>New Invoice</span>
              </button>

              <button
                type="button"
                onClick={handleSaveToHistory}
                className="min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Save className="w-4 h-4 text-[#2F7A78] dark:text-[#4FA3A0]" aria-hidden="true" />
                <span>Save</span>
              </button>

              <button
                type="button"
                onClick={() => setIsHistoryOpen(true)}
                className="min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <History className="w-4 h-4 text-[#2F7A78] dark:text-[#4FA3A0]" aria-hidden="true" />
                <span>History ({historyRecords.length})</span>
              </button>

              <button
                type="button"
                onClick={handlePrintInvoice}
                title="Print invoice directly on paper"
                className="min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4 text-[#2F7A78] dark:text-[#4FA3A0]" aria-hidden="true" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
                }
                aria-label={
                  theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
                }
                title={
                  theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
                }
                className="min-h-[44px] min-w-[44px] px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {theme === 'light' ? 'Dark' : 'Light'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Mobile Edit / Preview Tabs (< 900px) */}
        <div className="no-print min-[900px]:hidden max-w-7xl mx-auto px-4 sm:px-6 pb-4">
          <div
            role="tablist"
            aria-label="Invoice workspace view"
            className="grid grid-cols-2 p-1 rounded-xl bg-[#F0EDE6] dark:bg-[#232931] border border-[#E5E3DD] dark:border-[#303742]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'edit'}
              onClick={() => setMobileTab('edit')}
              className={`min-h-[44px] text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                mobileTab === 'edit'
                  ? 'bg-white dark:bg-[#2E3540] text-[#1E242B] dark:text-[#E6E8EB] shadow-xs'
                  : 'text-[#5A6572] dark:text-[#9CA6B2]'
              }`}
            >
              Edit
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'preview'}
              onClick={() => setMobileTab('preview')}
              className={`min-h-[44px] text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                mobileTab === 'preview'
                  ? 'bg-white dark:bg-[#2E3540] text-[#1E242B] dark:text-[#E6E8EB] shadow-xs'
                  : 'text-[#5A6572] dark:text-[#9CA6B2]'
              }`}
            >
              Preview
            </button>
          </div>
        </div>

        {/* Split-Screen Invoice Workspace */}
        <section
          id="print-workspace-wrapper"
          aria-label="Invoice editor and live preview"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10"
        >
          <div className="grid grid-cols-1 min-[900px]:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] gap-6 lg:gap-8 items-start">
            {/* Left Column: Invoice Editor */}
            <div
              className={`no-print ${
                mobileTab === 'edit' ? 'block' : 'hidden min-[900px]:block'
              }`}
            >
              <InvoiceEditor
                invoice={invoice}
                business={business}
                savedClients={savedClients}
                selectedClientId={selectedClientId}
                onChangeInvoice={setInvoice}
                onChangeBusiness={setBusiness}
                onSaveClient={handleSaveClient}
                onSelectSavedClient={handleSelectSavedClient}
                onDeleteSavedClient={handleDeleteSavedClient}
                onNotify={showToast}
              />
            </div>

            {/* Right Column: Live Crisp White A4 Paper Preview */}
            <div
              id="invoice-preview-column"
              className={`min-[900px]:sticky min-[900px]:top-20 space-y-3 ${
                mobileTab === 'preview' ? 'block' : 'hidden min-[900px]:block'
              }`}
            >
              <div className="no-print flex items-center justify-between px-1 text-xs text-[#5A6572] dark:text-[#9CA6B2]">
                <span>Live A4 Print Preview</span>
                <span>Zero Watermark · Vector PDF</span>
              </div>

              <InvoicePreview invoice={invoice} business={business} />
            </div>
          </div>
        </section>

        {/*
          AdSense-Safe Banner Slot (Far below the main workspace & Download PDF controls).
          Hidden by default (`display: none` via `.adsense-slot` in src/index.css) with fixed
          minimum height (90px desktop / 100px mobile) for zero CLS when enabled.
          HOW TO ENABLE AFTER GOOGLE ADSENSE APPROVAL:
          1. Remove `display: none;` from `.adsense-slot` in `src/index.css` (keep `@media print` rule).
          2. Paste your Google AdSense `<ins class="adsbygoogle" ...>` snippet inside this container.
          3. Load your AdSense script in `index.html` and call `(adsbygoogle = window.adsbygoogle || []).push({})`.
        */}
        <div
          className="no-print max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 my-6"
          aria-hidden="true"
        >
          <div className="adsense-slot w-full rounded-xl border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] items-center justify-center">
            {/* Paste approved Google AdSense responsive ad unit snippet here */}
          </div>
        </div>

        {/* Below-the-Fold Programmatic SEO Content */}
        <SeoContentSection template={activeTemplate} />
      </main>

      {/* Internal Linking Directory Footer */}
      <FooterDirectory
        currentSlug={activeTemplate.slug}
        onNavigate={navigateToPath}
      />

      {/* Recent Invoices & JSON Backup Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        records={historyRecords}
        onSaveCurrent={handleSaveToHistory}
        onLoadRecord={handleLoadRecord}
        onDuplicateRecord={handleDuplicateRecord}
        onDeleteRecord={handleDeleteRecord}
        onExportBackup={handleExportBackup}
        onImportBackupFile={handleImportBackupFile}
      />

      {/* Non-intrusive Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] shadow-lg px-4 py-3 flex items-center gap-2.5 text-sm text-[#1E242B] dark:text-[#E6E8EB]"
        >
          {toast.variant === 'error' ? (
            <AlertCircle
              className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <CheckCircle2
              className="w-4 h-4 text-[#2F7A78] dark:text-[#4FA3A0] shrink-0"
              aria-hidden="true"
            />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
