
export type BlogPost = {
    slug: string
    title: string
    category: string
    excerpt: string
    image: string
    date: string
    readTime: string
    documentId: string
    author: string
    authorInitials: string
}

export const blogPosts: BlogPost[] = [
    {
        slug: 'enterprise-barcode-scanners-field',
        title: 'Why Enterprise Barcode Scanners Fail in the Field (And What to Use Instead)',
        category: 'Barcode Tech',
        excerpt:
            'How to transition field and warehouse workers away from bulky legacy hardware to smartphone scanning without sacrificing pick speeds or drop resilience.',
        image: '/img/blog/barcode-scanners.png',
        date: '14 Oct 2024',
        readTime: '6 min read',
        documentId: 'DOC-241',
        author: 'Alex Rivera',
        authorInitials: 'AR',
    },
    {
        slug: 'cycle-counting-beats-annual-audits',
        title: 'Neuromyths in Inventory Control: Why Cycle Counting Beats Annual Audits',
        category: 'Inventory Management',
        excerpt:
            'Why continuous cycle counting creates more accurate inventory than relying on a single annual physical audit.',
        image: '/img/blog/cycle-counting.png',
        date: '28 Nov 2026',
        readTime: '8 min read',
        documentId: 'INV-2026-002',
        author: 'Invenka Editorial Team',
        authorInitials: 'IE',
    },
    {
        slug: 'year-end-asset-reconciliation',
        title: 'Your Year-End Asset Reconciliation & Field Glow Guide',
        category: 'Asset Tracking',
        excerpt:
            'A practical guide to preparing your asset records, reconciling equipment, and entering the new year with cleaner inventory data.',
        image: '/img/blog/year-end-assets.png',
        date: '02 Nov 2024',
        readTime: '7 min read',
        documentId: 'DOC-243',
        author: 'Clara Bennett',
        authorInitials: 'CB',
    },
    {
        slug: 'paper-pick-lists-high-throughput',
        title: 'The Hidden Cost of Paper Pick Lists in High-Throughput Hubs',
        category: 'Warehouse Ops',
        excerpt:
            'Paper-based picking workflows can create unnecessary delays and errors. Here is what modern warehouse teams can do instead.',
        image: '/img/blog/paper-pick-lists.png',
        date: '18 Nov 2024',
        readTime: '9 min read',
        documentId: 'DOC-244',
        author: 'Marcus Kross',
        authorInitials: 'MK',
    },
    {
        slug: 'qr-codes-vs-gs1-128',
        title: 'QR Codes vs. GS1-128: Demystifying Barcode Standards for Facilities',
        category: 'Barcode Tech',
        excerpt:
            'Understand the practical differences between QR codes and GS1-128 barcodes and where each approach makes sense.',
        image: '/img/blog/qr-codes.png',
        date: '29 Nov 2024',
        readTime: '15 min read',
        documentId: 'DOC-245',
        author: 'Devin Leung',
        authorInitials: 'DL',
    },
    {
        slug: 'zero-friction-tool-tracking',
        title: 'Zero-Friction Tool Tracking: Keeping Work Crews Accountable Across Sites',
        category: 'Asset Tracking',
        excerpt:
            'Learn how simple tool tracking workflows can help teams maintain accountability across jobsites and multiple locations.',
        image: '/img/blog/tool-tracking.png',
        date: '08 Dec 2024',
        readTime: '8 min read',
        documentId: 'DOC-246',
        author: 'Sara Thorne',
        authorInitials: 'ST',
    },
]

export const blogCategories = [
    'All',
    'Barcode & QR',
    'Warehouse Ops',
    'Asset Tracking',
    'Inventory Best Practices',
]

export const blogResources = [
    {
        type: 'PDF + XLSX',
        size: '4.2 MB',
        title: 'Field Kit',
        icon: 'qr_code_scanner',
    },
    {
        type: 'Interactive Template',
        size: '1.8 MB',
        title: 'Field Kit',
        icon: 'checklist',
    },
    {
        type: 'ROI Calculator',
        size: 'Web & Sheets',
        title: 'Field Kit',
        icon: 'speed',
    },
]
