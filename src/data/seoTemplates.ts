import { SeoTemplateDefinition } from '../types/invoice';

export const DEFAULT_TEMPLATE: SeoTemplateDefinition = {
  slug: '',
  category: 'default',
  directoryLabel: 'General Free Invoice Generator',
  metaTitle: 'Free Invoice Generator – No Watermark, Instant PDF | ClearBill',
  metaDescription:
    'Create and download clean, zero-watermark A4 PDF invoices in seconds. Saved locally in your browser with reusable business profiles, tax toggles, and client presets.',
  h1: 'Free Invoice Generator',
  subtitle:
    'Create crisp, zero-watermark A4 PDF invoices in seconds with your business profile saved privately in your browser.',
  nicheName: 'Professional',
  prefill: {
    documentTitle: 'INVOICE',
    currency: 'USD',
    billingMode: 'hours',
    taxEnabled: false,
    taxLabel: 'Tax',
    taxRate: 0,
    notes: 'Thank you for your business. Please include the invoice number as your payment reference.',
    terms: 'Payment due within 14 days of issue date.',
    items: [
      { description: 'Project Discovery & Strategy Workshop', quantity: 4, rate: 95 },
      { description: 'Deliverable Execution & Client Review', quantity: 10, rate: 95 },
    ],
  },
  steps: [
    {
      title: 'Enter your business and client details',
      description:
        'Add your company name, logo, address, and payment instructions once—your profile saves locally for future invoices.',
    },
    {
      title: 'Add line items, taxes, or discounts',
      description:
        'Switch between Hours and Quantity billing, choose your currency, and toggle tax, discount, or shipping as needed.',
    },
    {
      title: 'Download your zero-watermark A4 PDF',
      description:
        'Inspect the live A4 paper preview on the right, then click Download PDF to save a clean, print-ready document.',
    },
  ],
  checklist: [
    'Unique sequential invoice number (e.g., INV-2026-001)',
    'Issue date and clear payment due date',
    'Your business legal name, contact email, and address',
    'Client name, billing address, and tax registration ID if applicable',
    'Itemized services or products with hours/quantities and unit rates',
    'Subtotal, applicable taxes or discounts, and final amount due',
    'Direct payment instructions (bank transfer, UPI, or PayPal)',
  ],
  faqs: [
    {
      question: 'Is this invoice generator really free with no watermarks?',
      answer:
        'Yes. Every PDF you export is 100% free and completely free of ClearBill branding or watermarks. There are no sign-up walls or export limits.',
    },
    {
      question: 'Where is my business and client data stored?',
      answer:
        'All business profiles, saved clients, and invoice history stay strictly inside your own browser using localStorage. Nothing is uploaded to a remote server.',
    },
    {
      question: 'How do I back up my saved clients and invoice history?',
      answer:
        'Open the History & Backup drawer at any time to export a single JSON backup file containing your profile, clients, and past invoices, or import a backup on another device.',
    },
    {
      question: 'Can I switch between hourly billing and product quantities?',
      answer:
        'Yes. Use the Billing Mode toggle above the line items to switch column labels between Hours × Rate (supporting decimals like 2.5) and Qty × Price.',
    },
  ],
};

export const SEO_TEMPLATES: SeoTemplateDefinition[] = [
  // ── By Profession (7) ───────────────────────────────────────────────────────
  {
    slug: 'freelance-designer',
    category: 'profession',
    directoryLabel: 'Freelance UI/UX & Graphic Designer',
    metaTitle: 'Free Freelance Designer Invoice Generator (UI/UX & Graphic) | ClearBill',
    metaDescription:
      'Generate clean, client-ready freelance UI/UX and graphic design invoices in USD or INR. Supports hourly rates, revision tracking, and instant A4 PDF export.',
    h1: 'Free Freelance UI/UX & Graphic Designer Invoice Generator',
    subtitle:
      'Bill design sprints, Figma prototypes, and brand identity packages clearly with decimal hour support and instant PDF export.',
    nicheName: 'Freelance Designer',
    prefill: {
      documentTitle: 'INVOICE',
      currency: 'USD',
      billingMode: 'hours',
      taxEnabled: false,
      taxLabel: 'Tax',
      taxRate: 0,
      notes: 'Thank you for collaborating with us. Source files and final exports will be delivered upon settlement.',
      terms: 'Net 14 days. Late payments after 14 days may pause ongoing retainer availability.',
      items: [
        { description: 'UI/UX Wireframing & User Flow Architecture (Figma)', quantity: 12.5, rate: 85 },
        { description: 'High-Fidelity Design System & Interactive Prototype', quantity: 16, rate: 85 },
        { description: 'Brand Iconography & Export Assets', quantity: 4, rate: 75 },
      ],
    },
    steps: [
      {
        title: 'Save your studio or freelance profile once',
        description:
          'Upload your studio mark, contact info, and bank or PayPal details so every design invoice looks cohesive.',
      },
      {
        title: 'Break down design phases clearly',
        description:
          'Log discovery, wireframes, UI polish, and revisions using decimal hours or fixed-scope deliverable items.',
      },
      {
        title: 'Export a crisp A4 PDF for your client',
        description:
          'Save your client record for repeat retainers and download a clean PDF named automatically with your invoice number.',
      },
    ],
    checklist: [
      'Project or sprint name referenced in the line-item descriptions',
      'Separate line items for discovery, UI design, and extra revision rounds',
      'Decimal hours logged accurately (e.g., 2.5 hrs for stakeholder review)',
      'Your studio logo and preferred payout method (ACH, Wise, UPI, or PayPal)',
      'Clear copyright / source-file handoff terms in the Notes section',
    ],
    faqs: [
      {
        question: 'Should UI/UX designers bill by the hour or per project milestone?',
        answer:
          'Both work well depending on scope. Use Hours × Rate for ongoing retainers or design sprints, and switch to Qty × Price for fixed-price brand packages or milestone deposits.',
      },
      {
        question: 'Can I invoice international design clients in USD or EUR and domestic clients in INR?',
        answer:
          'Yes. You can switch between INR, USD, EUR, GBP, AUD, and CAD on any invoice without losing your saved studio profile.',
      },
      {
        question: 'How should I list out-of-scope design revisions?',
        answer:
          'Add a dedicated line item such as "Additional Revision Round (Out of Scope)" with exact hours or a flat fee so clients see why the total changed.',
      },
    ],
  },
  {
    slug: 'web-developer',
    category: 'profession',
    directoryLabel: 'Freelance Web Developer',
    metaTitle: 'Free Freelance Web Developer Invoice Generator | ClearBill',
    metaDescription:
      'Build detailed software and web development invoices for hourly sprints or milestone deliverables. Free A4 PDF export with zero watermarks.',
    h1: 'Free Freelance Web Developer Invoice Generator',
    subtitle:
      'Itemize frontend builds, API integrations, bug fixes, and deployment milestones with exact hourly or fixed-rate math.',
    nicheName: 'Web Developer',
    prefill: {
      documentTitle: 'INVOICE',
      currency: 'USD',
      billingMode: 'hours',
      taxEnabled: false,
      taxLabel: 'Tax',
      taxRate: 0,
      notes: 'All commits have been pushed to the staging repository for UAT sign-off.',
      terms: 'Net 15 days from invoice date.',
      items: [
        { description: 'Frontend Application Architecture & Responsive UI', quantity: 20, rate: 110 },
        { description: 'REST API Integration & Authentication Middleware', quantity: 10.5, rate: 110 },
        { description: 'Production Deployment & CI/CD Setup', quantity: 3.5, rate: 110 },
      ],
    },
    steps: [
      {
        title: 'Configure your developer billing identity',
        description:
          'Enter your LLC or sole-proprietor name, tax ID (EIN/GSTIN), and wire or ACH routing details.',
      },
      {
        title: 'Log sprint hours or milestone deliverables',
        description:
          'Toggle between Hours × Rate for time-and-materials contracts or Qty × Price for milestone-based builds.',
      },
      {
        title: 'Save to history and download PDF',
        description:
          'Archive the invoice locally for tax season and download a clean PDF ready for your client’s accounts payable team.',
      },
    ],
    checklist: [
      'Sprint dates, repository, or milestone number in item descriptions',
      'Separate lines for engineering hours, QA testing, and DevOps/hosting setup',
      'Reimbursable third-party licenses or cloud fees if applicable',
      'Valid tax ID (EIN, PAN/GSTIN, or VAT number) for corporate AP compliance',
      'ACH, wire transfer, or Wise details for fast international settlement',
    ],
    faqs: [
      {
        question: 'How do freelance web developers format milestone invoices?',
        answer:
          'Switch the billing toggle to Qty × Price, list the milestone (e.g., "Milestone 2: Backend API & Admin Portal (50%)") with Qty 1 and the milestone fee as Price.',
      },
      {
        question: 'Can I save recurring SaaS/agency retainer clients?',
        answer:
          'Yes. Click Save Client after entering their billing address and AP email, then load them in one click next month.',
      },
      {
        question: 'Are third-party domain or hosting reimbursements taxable?',
        answer:
          'Tax rules vary by jurisdiction. You can apply a discount or separate tax-exempt pass-through expenses as clear line items and toggle Tax on or off as required by your accountant.',
      },
    ],
  },
  {
    slug: 'photographer',
    category: 'profession',
    directoryLabel: 'Photographer & Shoot Packages',
    metaTitle: 'Free Photography Invoice Generator (Shoots & Packages) | ClearBill',
    metaDescription:
      'Create polished photography invoices for weddings, commercial shoots, retouching, and licensing fees. Free instant A4 PDF export.',
    h1: 'Free Photography Invoice Generator',
    subtitle:
      'Bill shoot packages, half-day/full-day coverage, post-processing, and usage licensing with clean itemized totals.',
    nicheName: 'Photography',
    prefill: {
      documentTitle: 'INVOICE',
      currency: 'USD',
      billingMode: 'qty',
      taxEnabled: false,
      taxLabel: 'Sales Tax',
      taxRate: 0,
      notes: 'High-resolution gallery link will be unlocked upon receipt of final balance.',
      terms: '50% retainer due on booking; remaining balance due prior to final gallery delivery.',
      items: [
        { description: 'Full-Day Commercial Brand Photoshoot (8 Hours Coverage)', quantity: 1, rate: 1450 },
        { description: 'Color Grading & High-Resolution Retouching (Per Image)', quantity: 25, rate: 18 },
        { description: 'Studio Lighting & Equipment Rental Fee', quantity: 1, rate: 220 },
      ],
    },
    steps: [
      {
        title: 'Brand the header with your photography logo',
        description:
          'Upload your studio mark and save your contact details so every shoot invoice matches your portfolio aesthetic.',
      },
      {
        title: 'List packages, retouching, and licensing',
        description:
          'Use Qty × Price to itemize shoot days, per-photo edits, travel expenses, and commercial usage rights.',
      },
      {
        title: 'Apply booking deposits or discounts and export',
        description:
          'Use the flat Discount toggle to deduct an already-paid booking deposit or offer a package discount before downloading the PDF.',
      },
    ],
    checklist: [
      'Shoot date, location, and event or campaign title',
      'Coverage package details (hours on-site and number of edited deliverables)',
      'Equipment rental, studio hire, or assistant fees if billed separately',
      'Commercial usage licensing scope (print, web, duration)',
      'Clear delivery timeline and gallery release terms',
    ],
    faqs: [
      {
        question: 'How do I show a 50% booking deposit already paid on a photography invoice?',
        answer:
          'Enable the Discount toggle in Flat mode and enter the deposit amount, or add a line item with a brief note explaining the remaining balance due.',
      },
      {
        question: 'Can I bill both package fees and per-image retouching on the same invoice?',
        answer:
          'Yes. With Qty × Price mode, enter Qty 1 for your shoot package and enter the exact edited photo count (e.g., 25) for per-image retouching.',
      },
      {
        question: 'Does the exported PDF preserve my studio logo sharply?',
        answer:
          'Yes. Your uploaded logo is rendered directly on the white A4 print sheet and exported via your browser’s vector PDF engine.',
      },
    ],
  },
  {
    slug: 'video-editor',
    category: 'profession',
    directoryLabel: 'Video Editor & Content Creator',
    metaTitle: 'Free Video Editor & Content Creator Invoice Generator | ClearBill',
    metaDescription:
      'Generate crisp invoices for YouTube editing, Reels/Shorts packages, color grading, and motion graphics. Free A4 PDF download.',
    h1: 'Free Video Editor & Content Creator Invoice Generator',
    subtitle:
      'Bill long-form edits, short-form Reels/Shorts bundles, sound design, and motion graphics cleanly in seconds.',
    nicheName: 'Video Editor',
    prefill: {
      documentTitle: 'INVOICE',
      currency: 'USD',
      billingMode: 'qty',
      taxEnabled: false,
      taxLabel: 'Tax',
      taxRate: 0,
      notes: 'Final 4K ProRes & H.264 deliverables uploaded to shared drive folder.',
      terms: 'Payment due within 7 days of delivery.',
      items: [
        { description: 'Long-Form YouTube Video Edit (12–15 min, Cut + Captions + SFX)', quantity: 4, rate: 250 },
        { description: 'Short-Form Vertical Reels / Shorts Cutdowns', quantity: 8, rate: 45 },
        { description: 'Custom Motion Graphics Intro & Lower Thirds Package', quantity: 1, rate: 180 },
      ],
    },
    steps: [
      {
        title: 'Add your creator or post-production details',
        description:
          'Store your name, channel/studio handle, and Wise, PayPal, or UPI payout details once in local storage.',
      },
      {
        title: 'Itemize deliverables per video or per hour',
        description:
          'Bill per finished video in Qty × Price mode or switch to Hours × Rate for raw-footage assembly and color grading.',
      },
      {
        title: 'Send a clean PDF to brands or creators',
        description:
          'Download an unwatermarked A4 PDF and keep an organized local archive of monthly retainer invoices.',
      },
    ],
    checklist: [
      'Video titles, episode numbers, or campaign deliverables',
      'Resolution/aspect ratio specs (e.g., 16:9 YouTube vs. 9:16 Reels)',
      'Included revision rounds and rush turnaround fees if applicable',
      'Stock music or licensed B-roll pass-through costs',
      'Fast payout details (PayPal, Wise, ACH, or UPI)',
    ],
    faqs: [
      {
        question: 'Should video editors charge per video or per hour?',
        answer:
          'For recurring YouTube or TikTok creators, per-video package pricing (Qty × Price) is predictable and easy to approve. For documentary or agency post-production, hourly or day rates (Hours × Rate) protect against scope creep.',
      },
      {
        question: 'Can I invoice brand sponsorship deals as a content creator?',
        answer:
          'Yes. List the sponsored integration, usage rights, and whitelisting duration as individual line items and export a professional PDF for the brand’s finance department.',
      },
      {
        question: 'How do I duplicate last month’s retainer invoice?',
        answer:
          'Open History & Backup, click Duplicate on any saved invoice, update the invoice number and dates, and download the new PDF.',
      },
    ],
  },
  {
    slug: 'consultant',
    category: 'profession',
    directoryLabel: 'Business & Strategy Consultant',
    metaTitle: 'Free Business & Strategy Consultant Invoice Generator | ClearBill',
    metaDescription:
      'Create executive-grade consulting invoices for advisory retainers, strategy workshops, and billable hours. Instant A4 PDF with no watermarks.',
    h1: 'Free Business & Strategy Consultant Invoice Generator',
    subtitle:
      'Present advisory retainers, executive workshops, and audit engagements with understated, boardroom-ready formatting.',
    nicheName: 'Consultant',
    prefill: {
      documentTitle: 'INVOICE',
      currency: 'USD',
      billingMode: 'hours',
      taxEnabled: false,
      taxLabel: 'Tax',
      taxRate: 0,
      notes: 'Prepared for Q2 Strategic Operations Review. Thank you for your partnership.',
      terms: 'Net 30 days via ACH or Wire Transfer.',
      items: [
        { description: 'Executive Strategy Advisory & Stakeholder Interviews', quantity: 8, rate: 225 },
        { description: 'Operational Audit & Financial Model Review', quantity: 6.5, rate: 225 },
        { description: 'Board Presentation Deck & Recommendations Memo', quantity: 4, rate: 200 },
      ],
    },
    steps: [
      {
        title: 'Set up your consulting practice details',
        description:
          'Include your firm name, corporate tax ID, address, and ACH/wire instructions for enterprise procurement teams.',
      },
      {
        title: 'Record billable advisory hours or retainers',
        description:
          'Use fractional hours for executive calls and workshops, or switch to Qty × Price for monthly retainer blocks.',
      },
      {
        title: 'Download an executive A4 PDF',
        description:
          'Export a crisp white-paper PDF without third-party logos or watermarks, and duplicate it effortlessly next billing cycle.',
      },
    ],
    checklist: [
      'Purchase Order (PO) number or engagement reference in Notes if required by enterprise clients',
      'Engagement period (e.g., March 1–31, 2026) and Net 15/30 payment terms',
      'Clear breakdown of advisory hours, workshops, and research deliverables',
      'Reimbursable travel or accommodation expenses if agreed',
      'Corporate bank wire / ACH routing details',
    ],
    faqs: [
      {
        question: 'Where should I put a client Purchase Order (PO) number?',
        answer:
          'Include the PO number in the first line item description or at the top of the Notes field so enterprise AP teams can match the invoice immediately.',
      },
      {
        question: 'Does ClearBill add any branding to consulting invoices?',
        answer:
          'No. The printed PDF contains strictly your business name, logo, and invoice content with zero ClearBill footers or watermarks.',
      },
      {
        question: 'Can I save multiple corporate clients with different tax IDs?',
        answer:
          'Yes. Save each client with their billing address and tax registration number, then switch between them using the Saved Client dropdown.',
      },
    ],
  },
  {
    slug: 'tutor',
    category: 'profession',
    directoryLabel: 'Private Tutor & Coaching',
    metaTitle: 'Free Private Tutor & Coaching Invoice Generator | ClearBill',
    metaDescription:
      'Create simple, clear invoices for private tutoring sessions, test prep, music lessons, and coaching packages. Free A4 PDF export.',
    h1: 'Free Private Tutor & Coaching Invoice Generator',
    subtitle:
      'Bill 1-on-1 lessons, exam prep packages, and monthly coaching sessions with effortless clarity for students and parents.',
    nicheName: 'Tutor & Coach',
    prefill: {
      documentTitle: 'INVOICE',
      currency: 'USD',
      billingMode: 'hours',
      taxEnabled: false,
      taxLabel: 'Tax',
      taxRate: 0,
      notes: 'Sessions covered algebra, calculus problem sets, and practice exam review.',
      terms: 'Payment due within 7 days via Bank Transfer, Zelle, or UPI.',
      items: [
        { description: '1-on-1 Mathematics Tutoring Sessions (4 × 1.5 hr)', quantity: 6, rate: 55 },
        { description: 'Custom Practice Workbook & Mock Test Grading', quantity: 1.5, rate: 45 },
      ],
    },
    steps: [
      {
        title: 'Enter your tutor or coaching academy profile',
        description:
          'Save your name, phone/email, and convenient payment instructions once so monthly billing takes under a minute.',
      },
      {
        title: 'Log lesson hours or monthly packages',
        description:
          'List session dates in the description and enter exact hours (including 45-minute or 90-minute sessions like 0.75 or 1.5).',
      },
      {
        title: 'Share a clean PDF receipt or invoice',
        description:
          'Download the A4 PDF to send via email or WhatsApp, or switch the title to RECEIPT once the family pays.',
      },
    ],
    checklist: [
      'Student name and parent/guardian billing contact',
      'Subject or coaching track and dates of completed sessions',
      'Total hours or session count multiplied by your hourly/session rate',
      'Easy payment options (Zelle, Venmo, UPI, bank transfer, or PayPal)',
      'Cancellation or rescheduling note if applicable',
    ],
    faqs: [
      {
        question: 'Can I bill 45-minute or 90-minute tutoring lessons accurately?',
        answer:
          'Yes. Hours × Rate accepts decimal inputs such as 0.75, 1.5, or 2.25 and computes the exact line total automatically.',
      },
      {
        question: 'How do I issue a payment receipt after a parent pays upfront?',
        answer:
          'Change the Document Title dropdown from INVOICE to RECEIPT, add a note stating "Paid in full," and download the PDF.',
      },
      {
        question: 'Can I reuse the same student profile every month?',
        answer:
          'Yes. Click Save Client to store the parent or student details locally and select them in one click each month.',
      },
    ],
  },
  {
    slug: 'contractor-home-services',
    category: 'profession',
    directoryLabel: 'Contractor, Electrician & Home Services',
    metaTitle: 'Free Contractor & Home Services Invoice Generator | ClearBill',
    metaDescription:
      'Create clear labor-and-materials invoices for contractors, electricians, plumbers, and tradespeople. Mobile-friendly with instant A4 PDF export.',
    h1: 'Free Contractor, Electrician & Home Services Invoice Generator',
    subtitle:
      'Separate skilled labor hours, call-out fees, and replacement parts cleanly—built to work smoothly on your phone on-site.',
    nicheName: 'Contractor & Home Services',
    prefill: {
      documentTitle: 'INVOICE',
      currency: 'USD',
      billingMode: 'qty',
      taxEnabled: true,
      taxLabel: 'Sales Tax',
      taxRate: 7,
      notes: 'All electrical work tested and verified to local safety code. 90-day workmanship warranty included.',
      terms: 'Payment due upon completion of job.',
      items: [
        { description: 'On-Site Diagnostic Call-Out & Safety Inspection', quantity: 1, rate: 95 },
        { description: 'Certified Electrician Labor (Hours)', quantity: 3.5, rate: 85 },
        { description: '20A Circuit Breaker & Copper Conduit Materials', quantity: 2, rate: 42 },
      ],
    },
    steps: [
      {
        title: 'Save your trade business and license details',
        description:
          'Add your company name, contractor license or tax ID, phone number, and payment instructions once on your phone or desktop.',
      },
      {
        title: 'Itemize labor, call-out fees, and materials',
        description:
          'List parts and labor lines clearly, then toggle Sales Tax or GST if required for materials and services in your area.',
      },
      {
        title: 'Preview and export PDF right from the job site',
        description:
          'Use the mobile Edit / Preview tabs to verify totals, then download the PDF to text or email to the homeowner.',
      },
    ],
    checklist: [
      'Service address and homeowner or property manager contact details',
      'Trade license number or insurance reference if required locally',
      'Separate line items for labor hours, call-out fees, and hardware/parts',
      'Applicable sales tax or VAT percentage',
      'Workmanship warranty terms and accepted payment methods',
    ],
    faqs: [
      {
        question: 'Can I create and download an invoice from my phone at a job site?',
        answer:
          'Yes. On mobile screens, ClearBill gives you clean Edit and Preview tabs with large 44px touch targets so you can finish an invoice and save the PDF in under two minutes.',
      },
      {
        question: 'How do I bill both hourly labor and fixed-price parts on one invoice?',
        answer:
          'Keep Qty × Price active and enter hours (e.g., 3.5) for labor rows and unit counts (e.g., 2) for materials—the math works identically.',
      },
      {
        question: 'Can I send an estimate first and convert it to an invoice later?',
        answer:
          'Yes. Set Document Title to QUOTATION, save it to History, and once approved, load it back, switch the title to INVOICE, and export.',
      },
    ],
  },

  // ── By Country & Tax (3) ────────────────────────────────────────────────────
  {
    slug: 'gst-invoice-india',
    category: 'country',
    directoryLabel: 'GST Invoice India (₹ INR, 18% GST)',
    metaTitle: 'Free GST Invoice Generator India (₹ INR, GSTIN & UPI) | ClearBill',
    metaDescription:
      'Create compliant Indian GST Tax Invoices in ₹ INR with 18% GST calculation, GSTIN fields, and UPI/NEFT payment details. Free A4 PDF export.',
    h1: 'Free GST Invoice Generator India',
    subtitle:
      'Generate crisp Tax Invoices in ₹ INR with automatic 18% GST calculation, seller/buyer GSTIN fields, and UPI or bank transfer details.',
    nicheName: 'Indian GST',
    prefill: {
      documentTitle: 'TAX INVOICE',
      currency: 'INR',
      billingMode: 'qty',
      taxEnabled: true,
      taxLabel: 'GST (18%)',
      taxRate: 18,
      notes: 'HSN/SAC Code: 998314. Payment accepted via UPI, NEFT, or IMPS.',
      terms: 'Payment due within 15 days. Subject to local jurisdiction.',
      items: [
        { description: 'Software Consulting & Implementation Services (SAC 998314)', quantity: 1, rate: 45000 },
        { description: 'Monthly Maintenance & Cloud Support', quantity: 1, rate: 12000 },
      ],
    },
    steps: [
      {
        title: 'Add your business name, GSTIN, and UPI details',
        description:
          'Enter your 15-digit GSTIN in the Tax ID field and add your UPI ID or NEFT bank details—saved automatically for future bills.',
      },
      {
        title: 'Enter client GSTIN and taxable line items',
        description:
          'Add your client’s billing address and GSTIN, include HSN/SAC codes in item descriptions, and verify the 18% GST rate (or adjust to 5%, 12%, or 28%).',
      },
      {
        title: 'Download a print-ready A4 Tax Invoice PDF',
        description:
          'Export a clean white A4 PDF formatted for Indian accounting records and GST filing without any watermarks.',
      },
    ],
    checklist: [
      'Document header clearly titled "TAX INVOICE"',
      'Sequential invoice number and date of issue',
      'Supplier name, address, and 15-character GSTIN',
      'Recipient name, billing address, and buyer GSTIN (for B2B input tax credit)',
      'HSN or SAC code included inside each line item description',
      'Taxable value, GST rate (5%, 12%, 18%, or 28%), and total invoice value in ₹ INR',
    ],
    faqs: [
      {
        question: 'Can I change the GST percentage from 18% to 5%, 12%, or 28%?',
        answer:
          'Yes. Simply edit the Tax Label (for example, "IGST" or "CGST + SGST") and enter any GST rate such as 5, 12, 18, or 28 in the tax percentage field.',
      },
      {
        question: 'Where should I mention HSN/SAC codes and my UPI ID?',
        answer:
          'Include the HSN or SAC code directly inside the line-item description and place your UPI ID or bank IFSC details in the Payment Details box under Your Business.',
      },
      {
        question: 'Does the ₹ INR formatter use Indian numbering (lakhs/crores)?',
        answer:
          'Yes. Selecting ₹ INR formats currency values with proper Indian locale grouping (such as ₹1,25,000.00).',
      },
    ],
  },
  {
    slug: 'uk-vat-invoice',
    category: 'country',
    directoryLabel: 'UK VAT Invoice (£ GBP, 20% VAT)',
    metaTitle: 'Free UK VAT Invoice Generator (£ GBP, 20% VAT) | ClearBill',
    metaDescription:
      'Generate HMRC-friendly UK VAT invoices in £ GBP with automatic 20% VAT calculation, VAT registration fields, and BACS/Faster Payments details.',
    h1: 'Free UK VAT Invoice Generator',
    subtitle:
      'Create clean £ GBP VAT invoices pre-configured with 20% VAT calculation, VAT registration fields, and UK bank sort code details.',
    nicheName: 'UK VAT',
    prefill: {
      documentTitle: 'TAX INVOICE',
      currency: 'GBP',
      billingMode: 'hours',
      taxEnabled: true,
      taxLabel: 'VAT',
      taxRate: 20,
      notes: 'Thank you for your business. Please quote the invoice number on your BACS payment.',
      terms: 'Payment due within 30 days via BACS / Faster Payments.',
      items: [
        { description: 'Technical Consultancy & Delivery Services', quantity: 14, rate: 75 },
        { description: 'Project Documentation & Handover Support', quantity: 3, rate: 65 },
      ],
    },
    steps: [
      {
        title: 'Enter your UK company and VAT registration number',
        description:
          'Save your business address, Companies House or VAT number in Tax ID, and Sort Code / Account Number in Payment Details.',
      },
      {
        title: 'Add goods or services and verify 20% VAT',
        description:
          'Itemize work in £ GBP; 20% VAT is calculated automatically on the net subtotal, or adjust to 5% or 0% for reduced/zero-rated supplies.',
      },
      {
        title: 'Export your A4 VAT invoice PDF',
        description:
          'Generate an A4-sized PDF (standard UK paper size) ready to send to UK clients and archive for Making Tax Digital bookkeeping.',
      },
    ],
    checklist: [
      'Unique sequential invoice number and tax point / issue date',
      'Your business name, UK trading address, and 9-digit VAT registration number',
      'Customer name and billing address',
      'Clear description of goods or services, net unit price, and quantity/hours',
      'Net subtotal, VAT rate (20%, 5%, or 0%), VAT amount, and gross total in £ GBP',
      'BACS Sort Code and Account Number in Payment Details',
    ],
    faqs: [
      {
        question: 'Is A4 the right paper size for UK VAT invoices?',
        answer:
          'Yes. ClearBill formats every PDF specifically to standard A4 dimensions (210mm × 297mm) with 12mm print margins.',
      },
      {
        question: 'What if I am a UK sole trader who is not VAT-registered?',
        answer:
          'Simply uncheck the Tax toggle and change the Document Title from TAX INVOICE to INVOICE—your total will display cleanly without VAT.',
      },
      {
        question: 'Can I adjust the VAT rate for reduced-rate 5% supplies?',
        answer:
          'Yes. Edit the Tax % field from 20 to 5 (or 0 for zero-rated items) and the VAT line updates immediately.',
      },
    ],
  },
  {
    slug: 'us-freelance-invoice',
    category: 'country',
    directoryLabel: 'US Freelancer & 1099 Contractor ($ USD)',
    metaTitle: 'Free US Freelancer & 1099 Contractor Invoice Generator ($ USD) | ClearBill',
    metaDescription:
      'Create clean $ USD invoices tailored for US freelancers, sole proprietors, LLCs, and 1099 independent contractors. Free instant PDF export.',
    h1: 'Free US Freelancer & 1099 Contractor Invoice Generator',
    subtitle:
      'Send crisp $ USD invoices with EIN/W-9 reference readiness, ACH or Zelle details, and Net 15/30 payment terms.',
    nicheName: 'US 1099 Contractor',
    prefill: {
      documentTitle: 'INVOICE',
      currency: 'USD',
      billingMode: 'hours',
      taxEnabled: false,
      taxLabel: 'Sales Tax',
      taxRate: 0,
      notes: '1099 Contractor services. W-9 form available on request.',
      terms: 'Net 15 days. Payable via ACH Bank Transfer, Check, or Zelle.',
      items: [
        { description: 'Independent Contractor Services — Week 1–2', quantity: 24, rate: 85 },
        { description: 'Project Deliverables & Client Syncs', quantity: 6, rate: 85 },
      ],
    },
    steps: [
      {
        title: 'Add your legal name, LLC, or DBA and EIN',
        description:
          'Enter your business name, US mailing address, and EIN (so you do not need to share your SSN on invoices) along with ACH instructions.',
      },
      {
        title: 'Log billable hours or flat-fee milestones',
        description:
          'Enter hourly rates or project fees in $ USD, and enable Sales Tax only if your state taxes the specific service or product.',
      },
      {
        title: 'Download PDF and save for 1099 reconciliation',
        description:
          'Save each invoice to your local History drawer to verify year-end totals against client 1099-NEC forms.',
      },
    ],
    checklist: [
      'Your legal name or LLC name matching your W-9 form',
      'Employer Identification Number (EIN) if applicable, rather than personal SSN',
      'Client company name, billing contact email, and address',
      'Clear Net 15 or Net 30 payment terms and due date',
      'ACH routing/account numbers, Zelle handle, or check mailing address',
    ],
    faqs: [
      {
        question: 'Do US 1099 freelancers need to charge sales tax on invoices?',
        answer:
          'Most professional consulting and creative services are exempt from sales tax in many US states, though some states tax specific services or digital/physical goods. Tax is disabled by default here and can be turned on in one click if your state requires it.',
      },
      {
        question: 'Should I put my SSN on a 1099 invoice?',
        answer:
          'No. Provide your SSN only on a secure W-9 form—use an IRS EIN in the Tax ID field on invoices if a client asks for a tax identifier.',
      },
      {
        question: 'Can I track my paid/sent invoices for quarterly estimated taxes?',
        answer:
          'Yes. Saving each invoice to History stores the date, client, and total locally, and you can export a JSON backup anytime.',
      },
    ],
  },

  // ── By Document Type (2) ────────────────────────────────────────────────────
  {
    slug: 'proforma-invoice',
    category: 'document',
    directoryLabel: 'Proforma Invoice Generator',
    metaTitle: 'Free Proforma Invoice Generator – Advance & Customs Ready | ClearBill',
    metaDescription:
      'Create clean Proforma Invoices for advance payments, international shipping, and B2B purchase approvals. Free A4 PDF download with zero watermarks.',
    h1: 'Free Proforma Invoice Generator',
    subtitle:
      'Issue formal advance-payment and pre-shipment Proforma Invoices with clear unit prices, shipping charges, and validity terms.',
    nicheName: 'Proforma Invoice',
    prefill: {
      documentTitle: 'PROFORMA INVOICE',
      currency: 'USD',
      billingMode: 'qty',
      taxEnabled: false,
      taxLabel: 'Tax',
      taxRate: 0,
      notes: 'This is a Proforma Invoice issued prior to dispatch / final commercial billing. Valid for 30 days.',
      terms: '50% advance payment required to initiate order fulfillment; balance prior to shipment.',
      items: [
        { description: 'Custom Manufactured Hardware Units (Batch A)', quantity: 20, rate: 140 },
        { description: 'Export Packaging & Protective Crating', quantity: 1, rate: 160 },
      ],
    },
    steps: [
      {
        title: 'Confirm the PROFORMA INVOICE header',
        description:
          'Your document is pre-titled PROFORMA INVOICE so buyers and customs teams distinguish it immediately from a final tax invoice.',
      },
      {
        title: 'Add item quantities, unit costs, and shipping',
        description:
          'Enter product quantities, enable the Shipping toggle for freight charges, and apply any agreed volume discount.',
      },
      {
        title: 'Export PDF and convert to final invoice later',
        description:
          'Save the Proforma to History. When the shipment goes out, load it back, switch the title to INVOICE or TAX INVOICE, and issue the final bill.',
      },
    ],
    checklist: [
      'Explicit "PROFORMA INVOICE" title at the top of the document',
      'Proforma reference number, issue date, and quote validity period',
      'Seller and buyer company names, addresses, and tax/export IDs',
      'Exact unit quantities, unit prices, and optional freight/shipping line',
      'Advance deposit percentage and delivery lead-time note',
    ],
    faqs: [
      {
        question: 'What is the difference between a Proforma Invoice and a Tax Invoice?',
        answer:
          'A Proforma Invoice is a preliminary bill of sale sent before goods are shipped or services begin—useful for securing advance deposits, letters of credit, or customs clearance. Once fulfilled, you issue a final Tax Invoice or commercial Invoice.',
      },
      {
        question: 'Can I include freight or shipping charges on a Proforma Invoice?',
        answer:
          'Yes. Enable the Shipping toggle below the line items to add freight, courier, or handling charges cleanly above the Grand Total.',
      },
      {
        question: 'How do I turn a Proforma Invoice into a final Invoice?',
        answer:
          'Load the saved Proforma from your History drawer, update the Document Title to INVOICE, increment the invoice number, and download the final PDF.',
      },
    ],
  },
  {
    slug: 'quotation-estimate',
    category: 'document',
    directoryLabel: 'Project Quotation & Estimate',
    metaTitle: 'Free Project Quotation & Estimate Generator | ClearBill',
    metaDescription:
      'Create clear, itemized project quotations and client estimates in seconds. Include validity dates, discounts, and export as a zero-watermark A4 PDF.',
    h1: 'Free Project Quotation & Estimate Generator',
    subtitle:
      'Present transparent scope breakdowns, pricing options, and quote validity windows so clients can approve projects faster.',
    nicheName: 'Quotation & Estimate',
    prefill: {
      documentTitle: 'QUOTATION',
      currency: 'USD',
      billingMode: 'qty',
      taxEnabled: false,
      taxLabel: 'Tax',
      taxRate: 0,
      notes: 'Scope includes initial discovery, implementation, and 14 days of post-launch support.',
      terms: 'This quotation is valid for 14 days from the issue date. 40% deposit due upon acceptance.',
      items: [
        { description: 'Phase 1: Discovery, Audit & Technical Blueprint', quantity: 1, rate: 850 },
        { description: 'Phase 2: Core Build & Quality Assurance', quantity: 1, rate: 2400 },
        { description: 'Phase 3: Launch, Training & Documentation', quantity: 1, rate: 550 },
      ],
    },
    steps: [
      {
        title: 'Set the title to QUOTATION and define validity',
        description:
          'Use the Due Date field as your Quote Valid Until date so prospects know how long your pricing holds.',
      },
      {
        title: 'Break the project into transparent phases',
        description:
          'List each milestone, deliverable, or estimated hour block clearly, and optionally show an early-approval discount.',
      },
      {
        title: 'Download the proposal PDF and convert on approval',
        description:
          'Send a clean A4 PDF quote. When the client approves, open it from History, change QUOTATION to INVOICE, and bill right away.',
      },
    ],
    checklist: [
      'Clear "QUOTATION" document title and unique quote reference number',
      'Issue date and explicit expiration ("Valid Until") date',
      'Phased deliverables or estimated hours with transparent unit pricing',
      'Any assumptions, exclusions, or deposit terms in Notes & Terms',
      'Optional volume or early-bird discount clearly shown before the total',
    ],
    faqs: [
      {
        question: 'How do I convert an accepted quotation into an invoice?',
        answer:
          'Save your quote in History. When the client says yes, click Load or Duplicate in the History drawer, switch Document Title from QUOTATION to INVOICE, assign your next invoice number, and download the PDF.',
      },
      {
        question: 'Can I change the title from QUOTATION to ESTIMATE or PROPOSAL?',
        answer:
          'Yes. Select Custom or type directly into the Document Title field to label the sheet ESTIMATE, QUOTATION, or PROJECT QUOTE.',
      },
      {
        question: 'How do I show a bundle discount on a quote?',
        answer:
          'Turn on the Discount toggle and pick either Percentage (%) or Flat amount—the savings line renders cleanly right above the Grand Total.',
      },
    ],
  },
];

export const TEMPLATE_BY_SLUG: Record<string, SeoTemplateDefinition> = SEO_TEMPLATES.reduce(
  (acc, template) => {
    acc[template.slug] = template;
    return acc;
  },
  {} as Record<string, SeoTemplateDefinition>
);

export function getTemplateForPath(pathname: string): {
  template: SeoTemplateDefinition;
  matched: boolean;
} {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/') {
    return { template: DEFAULT_TEMPLATE, matched: true };
  }
  const match = /^\/template\/([a-z0-9-]+)$/i.exec(cleanPath);
  if (match) {
    const slug = match[1].toLowerCase();
    const found = TEMPLATE_BY_SLUG[slug];
    if (found) {
      return { template: found, matched: true };
    }
  }
  return { template: DEFAULT_TEMPLATE, matched: false };
}
