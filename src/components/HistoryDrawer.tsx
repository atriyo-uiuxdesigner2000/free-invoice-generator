import React, { useEffect, useRef } from 'react';
import {
  X,
  Download,
  Upload,
  Copy,
  Trash2,
  FolderOpen,
  Save,
  FileText,
} from 'lucide-react';
import { SavedInvoiceRecord } from '../types/invoice';
import { formatCurrency, formatDisplayDate } from '../utils/format';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  records: SavedInvoiceRecord[];
  onSaveCurrent: () => void;
  onLoadRecord: (record: SavedInvoiceRecord) => void;
  onDuplicateRecord: (record: SavedInvoiceRecord) => void;
  onDeleteRecord: (id: string) => void;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  records,
  onSaveCurrent,
  onLoadRecord,
  onDuplicateRecord,
  onDeleteRecord,
  onExportBackup,
  onImportBackupFile,
}) => {
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E242B]/40 dark:bg-black/60 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white dark:bg-[#232931] border-l border-[#E5E3DD] dark:border-[#303742] h-full flex flex-col shadow-xl">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E5E3DD] dark:border-[#303742]">
          <div>
            <h2
              id="history-drawer-title"
              className="text-base font-semibold text-[#1E242B] dark:text-[#E6E8EB]"
            >
              Recent Invoices & Backup
            </h2>
            <p className="text-xs text-[#5A6572] dark:text-[#9CA6B2] mt-0.5">
              Stored privately in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close history drawer"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[#5A6572] dark:text-[#9CA6B2] hover:text-[#1E242B] dark:hover:text-[#E6E8EB] hover:bg-[#FAF9F6] dark:hover:bg-[#1B1F24] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Save Current Action */}
        <div className="px-5 py-3.5 border-b border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6] dark:bg-[#1B1F24] flex items-center justify-between gap-3">
          <span className="text-xs text-[#4D5661] dark:text-[#9CA6B2]">
            {records.length} {records.length === 1 ? 'saved invoice' : 'saved invoices'}
          </span>
          <button
            type="button"
            onClick={onSaveCurrent}
            className="min-h-[44px] px-4 py-2 text-xs font-medium rounded-lg bg-[#2F7A78] hover:bg-[#266563] dark:bg-[#4FA3A0] dark:hover:bg-[#5EB3B0] text-white dark:text-[#14181D] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            Save Current Invoice
          </button>
        </div>

        {/* Saved Invoices List */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {records.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-3 border border-dashed border-[#E5E3DD] dark:border-[#303742] rounded-xl">
              <FileText
                className="w-8 h-8 mx-auto text-[#8A94A0] dark:text-[#6E7785]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#1E242B] dark:text-[#E6E8EB]">
                  No saved invoices yet
                </p>
                <p className="text-xs text-[#5A6572] dark:text-[#9CA6B2] max-w-xs mx-auto leading-relaxed">
                  Save your current invoice to reload, duplicate, or export a JSON backup anytime.
                </p>
              </div>
            </div>
          ) : (
            records.map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-xl border border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6] dark:bg-[#1B1F24] space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#5A6572] dark:text-[#9CA6B2]">
                      <span className="font-mono-tabular font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
                        {rec.invoice.invoiceNumber || 'Draft'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">
                        {rec.invoice.documentTitle || 'INVOICE'}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-[#1E242B] dark:text-[#E6E8EB] truncate mt-0.5">
                      {rec.invoice.clientName || 'Unnamed Client'}
                    </div>
                    <div className="text-xs text-[#5A6572] dark:text-[#9CA6B2] mt-0.5">
                      Issued {formatDisplayDate(rec.invoice.issueDate)}
                    </div>
                  </div>
                  <div className="text-sm font-semibold font-mono-tabular text-[#1E242B] dark:text-[#E6E8EB] shrink-0">
                    {formatCurrency(rec.totalAmount, rec.currency)}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onLoadRecord(rec)}
                    className="flex-1 min-h-[40px] px-3 text-xs font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Load
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicateRecord(rec)}
                    className="flex-1 min-h-[40px] px-3 text-xs font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Duplicate
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRecord(rec.id)}
                    aria-label={`Delete ${rec.invoice.invoiceNumber}`}
                    className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#5A6572] dark:text-[#9CA6B2] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* JSON Backup Export / Import Footer */}
        <div className="p-5 border-t border-[#E5E3DD] dark:border-[#303742] bg-[#FAF9F6] dark:bg-[#1B1F24] space-y-2.5">
          <div className="text-xs font-medium text-[#4D5661] dark:text-[#9CA6B2]">
            Backup & Restore (Profile, Clients & History)
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onExportBackup}
              className="min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg border border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] text-[#1E242B] dark:text-[#E6E8EB] hover:border-[#2F7A78] dark:hover:border-[#4FA3A0] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              Import JSON
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onImportBackupFile(file);
                }
                e.target.value = '';
              }}
              className="sr-only"
              aria-label="Import JSON backup file"
            />
          </div>
        </div>
      </aside>
    </div>
  );
};
