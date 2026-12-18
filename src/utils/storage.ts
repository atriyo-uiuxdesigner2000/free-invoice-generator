import {
  BackupPayload,
  BusinessProfile,
  CurrencyCode,
  SavedClient,
  SavedInvoiceRecord,
  ThemeMode,
} from '../types/invoice';

const STORAGE_KEYS = {
  THEME: 'clearbill_theme',
  BUSINESS_PROFILE: 'clearbill_business_profile',
  SAVED_CLIENTS: 'clearbill_saved_clients',
  INVOICE_HISTORY: 'clearbill_invoice_history',
  INVOICE_SEQ: 'clearbill_invoice_seq',
} as const;

export const DEFAULT_BUSINESS_PROFILE: BusinessProfile = {
  name: '',
  logoDataUrl: '',
  address: '',
  email: '',
  phone: '',
  taxId: '',
  paymentDetails: '',
};

const VALID_CURRENCIES: CurrencyCode[] = ['INR', 'USD', 'EUR', 'GBP', 'AUD', 'CAD'];

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadTheme(): ThemeMode {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.THEME);
    return val === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // Ignore storage quota errors
  }
}

export function loadBusinessProfile(): BusinessProfile {
  const stored = safeReadJson<Partial<BusinessProfile>>(STORAGE_KEYS.BUSINESS_PROFILE, {});
  return {
    name: typeof stored.name === 'string' ? stored.name : '',
    logoDataUrl: typeof stored.logoDataUrl === 'string' ? stored.logoDataUrl : '',
    address: typeof stored.address === 'string' ? stored.address : '',
    email: typeof stored.email === 'string' ? stored.email : '',
    phone: typeof stored.phone === 'string' ? stored.phone : '',
    taxId: typeof stored.taxId === 'string' ? stored.taxId : '',
    paymentDetails: typeof stored.paymentDetails === 'string' ? stored.paymentDetails : '',
  };
}

export function saveBusinessProfile(profile: BusinessProfile): boolean {
  return safeWriteJson(STORAGE_KEYS.BUSINESS_PROFILE, profile);
}

export function loadSavedClients(): SavedClient[] {
  const stored = safeReadJson<unknown>(STORAGE_KEYS.SAVED_CLIENTS, []);
  if (!Array.isArray(stored)) return [];
  return stored.filter(
    (c): c is SavedClient =>
      Boolean(c) &&
      typeof c === 'object' &&
      typeof (c as SavedClient).id === 'string' &&
      typeof (c as SavedClient).name === 'string'
  );
}

export function saveSavedClients(clients: SavedClient[]): boolean {
  return safeWriteJson(STORAGE_KEYS.SAVED_CLIENTS, clients);
}

export function loadInvoiceHistory(): SavedInvoiceRecord[] {
  const stored = safeReadJson<unknown>(STORAGE_KEYS.INVOICE_HISTORY, []);
  if (!Array.isArray(stored)) return [];
  return stored.filter(
    (r): r is SavedInvoiceRecord =>
      Boolean(r) &&
      typeof r === 'object' &&
      typeof (r as SavedInvoiceRecord).id === 'string' &&
      Boolean((r as SavedInvoiceRecord).invoice) &&
      Array.isArray((r as SavedInvoiceRecord).invoice.items)
  );
}

export function saveInvoiceHistory(records: SavedInvoiceRecord[]): boolean {
  return safeWriteJson(STORAGE_KEYS.INVOICE_HISTORY, records);
}

export function loadInvoiceSequence(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.INVOICE_SEQ);
    const parsed = raw ? parseInt(raw, 10) : 1;
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
  } catch {
    return 1;
  }
}

export function saveInvoiceSequence(seq: number): void {
  try {
    const safeSeq = Number.isFinite(seq) && seq >= 1 ? Math.floor(seq) : 1;
    localStorage.setItem(STORAGE_KEYS.INVOICE_SEQ, String(safeSeq));
  } catch {
    // Ignore storage errors
  }
}

export function createBackupPayload(): BackupPayload {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    theme: loadTheme(),
    invoiceSequence: loadInvoiceSequence(),
    businessProfile: loadBusinessProfile(),
    savedClients: loadSavedClients(),
    invoiceHistory: loadInvoiceHistory(),
  };
}

export interface BackupImportResult {
  ok: boolean;
  error?: string;
  data?: BackupPayload;
}

export function parseAndValidateBackup(rawJson: string): BackupImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'Invalid JSON file. Please choose a valid ClearBill backup.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Backup file structure is invalid.' };
  }

  const obj = parsed as Record<string, unknown>;
  if (obj.version !== 1) {
    return { ok: false, error: 'Unsupported backup version.' };
  }

  const rawProfile =
    obj.businessProfile && typeof obj.businessProfile === 'object'
      ? (obj.businessProfile as Partial<BusinessProfile>)
      : {};

  const businessProfile: BusinessProfile = {
    name: typeof rawProfile.name === 'string' ? rawProfile.name : '',
    logoDataUrl:
      typeof rawProfile.logoDataUrl === 'string' &&
      rawProfile.logoDataUrl.startsWith('data:image/')
        ? rawProfile.logoDataUrl
        : '',
    address: typeof rawProfile.address === 'string' ? rawProfile.address : '',
    email: typeof rawProfile.email === 'string' ? rawProfile.email : '',
    phone: typeof rawProfile.phone === 'string' ? rawProfile.phone : '',
    taxId: typeof rawProfile.taxId === 'string' ? rawProfile.taxId : '',
    paymentDetails: typeof rawProfile.paymentDetails === 'string' ? rawProfile.paymentDetails : '',
  };

  const savedClients: SavedClient[] = Array.isArray(obj.savedClients)
    ? obj.savedClients
        .filter(
          (c): c is SavedClient =>
            Boolean(c) &&
            typeof c === 'object' &&
            typeof (c as SavedClient).id === 'string' &&
            typeof (c as SavedClient).name === 'string'
        )
        .map((c) => ({
          id: c.id,
          name: c.name,
          email: typeof c.email === 'string' ? c.email : '',
          phone: typeof c.phone === 'string' ? c.phone : '',
          address: typeof c.address === 'string' ? c.address : '',
          taxId: typeof c.taxId === 'string' ? c.taxId : '',
          updatedAt: typeof c.updatedAt === 'string' ? c.updatedAt : new Date().toISOString(),
        }))
    : [];

  const invoiceHistory: SavedInvoiceRecord[] = Array.isArray(obj.invoiceHistory)
    ? obj.invoiceHistory.filter((rec): rec is SavedInvoiceRecord => {
        if (!rec || typeof rec !== 'object') return false;
        const r = rec as SavedInvoiceRecord;
        if (typeof r.id !== 'string' || !r.invoice || typeof r.invoice !== 'object') return false;
        if (!Array.isArray(r.invoice.items)) return false;
        if (!VALID_CURRENCIES.includes(r.currency)) return false;
        return true;
      })
    : [];

  const invoiceSequence =
    typeof obj.invoiceSequence === 'number' && Number.isFinite(obj.invoiceSequence) && obj.invoiceSequence >= 1
      ? Math.floor(obj.invoiceSequence)
      : 1;

  const theme: ThemeMode = obj.theme === 'dark' ? 'dark' : 'light';

  const validated: BackupPayload = {
    version: 1,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
    theme,
    invoiceSequence,
    businessProfile,
    savedClients,
    invoiceHistory,
  };

  return { ok: true, data: validated };
}
