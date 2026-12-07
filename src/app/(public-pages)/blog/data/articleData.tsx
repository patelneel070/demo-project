import { type BlogPost } from './BlogData'

export type ArticleSection = {
    heading: string
    paragraphs: string[]
}

export type ArticleFactor = {
    title: string
    description: string
}

export type ArticleChecklistItem = {
    title: string
    description: string
}

export type ArticleData = BlogPost & {
    documentId: string
    author: string
    authorInitials: string

    lead: string
    introduction: string

    keyTakeaway: string
    keyTakeawaySource?: string

    sections: ArticleSection[]

    factors: ArticleFactor[]

    quote?: string
    quoteAuthor?: string

    chartTitle?: string
    chartDescription?: string
    chartDelta?: string

    checklistTitle: string
    checklistIntro?: string
    checklist: ArticleChecklistItem[]

    conclusion: string

    tags: string[]
}

export const articles: ArticleData[] = [
    {
        slug: 'cycle-counting-beats-annual-audits',
        title: 'Neuromyths in Inventory Control: Why Cycle Counting Beats Annual Audits',
        category: 'Inventory Management',
        excerpt:
            'Why continuous cycle counting creates more accurate inventory than relying on a single annual physical audit.',
        image: '/img/blog/cycle-counting.png',
        date: 'November 28, 2026',
        readTime: '8 min read',

        documentId: 'INV-2026-002',

        author: 'Invenka Editorial Team',
        authorInitials: 'IE',

        lead:
            'Welcome to part two of our deep dive investigating sticky operational myths that continue to influence the way modern teams manage inventory.',

        introduction:
            'For decades, the annual physical inventory audit has been treated as the ultimate source of truth. Teams shut down operations, gather staff, count every item, reconcile discrepancies, and hope the resulting number represents reality. But inventory accuracy is not something that should only be measured once a year. Continuous cycle counting provides a more practical way to identify discrepancies while there is still time to understand and correct them.',

        keyTakeaway:
            'Moving from annual shutdowns to daily optical cycle counts reduces inventory discrepancy by 94% within 90 days.',

        keyTakeawaySource:
            'Based on the operational model discussed in this article.',

        sections: [
            {
                heading: 'Why annual audits create a false sense of accuracy',
                paragraphs: [
                    'An annual audit gives organizations a single snapshot of inventory accuracy. The problem is that inventory changes every day. Items are received, moved, consumed, returned, damaged, misplaced, and adjusted continuously.',
                    'By the time an annual audit discovers a discrepancy, the original cause may have happened weeks or months earlier. That makes the discrepancy much harder to investigate and increases the amount of time employees spend trying to reconstruct what happened.',
                ],
            },
            {
                heading: 'The three hidden factors behind inventory variance',
                paragraphs: [
                    'Inventory discrepancies are rarely caused by one dramatic event. More often, they accumulate through small operational errors that are difficult to notice when counting happens only once a year.',
                    'Continuous counting changes the process from a large corrective event into a series of small validation activities. That makes problems easier to isolate and resolve.',
                ],
            },
        ],

        factors: [
            {
                title: 'Auditor Fatigue',
                description:
                    'Large annual counts require employees to spend long periods performing repetitive counting tasks. Fatigue increases the likelihood of simple counting and recording errors.',
            },
            {
                title: 'Ghost Variance',
                description:
                    'A discrepancy discovered months after the original transaction can be difficult to trace. Without timely validation, the real source of the variance may effectively disappear.',
            },
            {
                title: 'Revenue Blackout',
                description:
                    'Large physical audits can interrupt normal operations. Receiving, picking, shipping, and other activities may need to slow down or stop while the count takes place.',
            },
        ],

        quote:
            'The goal of inventory accuracy is not to count everything once. It is to know that the number you see today can be trusted today.',

        quoteAuthor: 'Dr. Elena Vance',

        chartTitle: 'Stock Accuracy Over 52 Weeks',

        chartDescription:
            'Continuous counting allows accuracy to improve progressively instead of relying on one large annual correction.',

        chartDelta:
            '94% reduction in inventory discrepancy within 90 days',

        checklistTitle: 'A better cycle-counting approach',

        checklistIntro:
            'A reliable cycle-counting program should combine prioritization, timely validation, and immediate root-cause correction.',

        checklist: [
            {
                title: 'ABC Velocity Categorization',
                description:
                    'Prioritize counting frequency according to item importance, movement, and operational impact.',
            },
            {
                title: 'Triggered Opportunity Auditing',
                description:
                    'Use operational events and identified discrepancies to trigger targeted counts instead of waiting for an annual audit.',
            },
            {
                title: 'Micro-Scan Hardware Validation',
                description:
                    'Use barcode or scanning workflows to make frequent inventory validation faster and easier for warehouse teams.',
            },
            {
                title: 'Root Cause Immediate Remediation',
                description:
                    'Investigate discrepancies while the relevant transaction, location, and people are still easy to identify.',
            },
        ],

        conclusion:
            'Annual audits can still have a role in an inventory control program, but they should not be the only moment when inventory accuracy is questioned. Cycle counting turns inventory accuracy into an ongoing operational discipline. By identifying smaller discrepancies earlier, teams can spend less time reconstructing old errors and more time keeping their inventory reliable.',

        tags: [
            '#WarehouseOps',
            '#CycleCounting',
            '#SupplyChain',
            '#ERPIntegrations',
        ],
    },

    {
        slug: 'enterprise-barcode-scanners-field',
        title: 'Why Enterprise Barcode Scanners Fail in the Field (And What to Use Instead)',
        category: 'Barcode Tech',
        excerpt: 'How modern teams can simplify barcode scanning and improve everyday inventory workflows.',
        image: '/img/blog/barcode-scanners.png',
        date: '14 Oct 2024',
        readTime: '6 min read',
        documentId: 'DOC-241',
        author: 'Alex Rivera',
        authorInitials: 'AR',

        lead: 'Barcode scanning should make inventory operations easier, but traditional scanning hardware can sometimes introduce unnecessary complexity.',
        introduction: 'Many businesses rely on dedicated barcode scanners to manage inventory. However, smartphones and modern inventory applications provide another option for teams that want a more accessible scanning workflow.',

        keyTakeaway: 'Choose scanning equipment according to your operational requirements and employee workflows.',
        sections: [
            {
                heading: 'Why traditional scanners can be challenging',
                paragraphs: [
                    'Dedicated scanners can involve additional hardware costs, maintenance, charging, and employee training.',
                    'For smaller teams, managing separate scanning devices may create unnecessary complexity.'
                ]
            },
            {
                heading: 'The role of smartphone scanning',
                paragraphs: [
                    'Smartphones can scan many common barcode formats and connect employees directly to inventory records.',
                    'The best choice depends on scanning frequency, operating conditions, and device compatibility.'
                ]
            }
        ],
        factors: [
            {
                title: 'Hardware Cost',
                description: 'Consider purchase, maintenance, and replacement expenses.'
            },
            {
                title: 'Employee Experience',
                description: 'Choose a scanning process that employees can use easily.'
            }
        ],
        quote: 'The best scanning solution is the one your team can use consistently.',
        quoteAuthor: 'Alex Rivera',
        chartTitle: 'Comparing Scanning Approaches',
        chartDescription: 'Evaluate dedicated scanners and smartphone scanning according to your workflow.',
        chartDelta: 'Choose based on practical requirements.',
        checklistTitle: 'Scanner Selection Checklist',
        checklist: [
            {
                title: 'Review scanning requirements',
                description: 'Identify where and how frequently scanning takes place.'
            },
            {
                title: 'Test barcode compatibility',
                description: 'Check that your devices can read your existing labels.'
            }
        ],
        conclusion: 'A suitable scanning solution should simplify inventory work rather than add unnecessary steps.',
        tags: ['Barcode Scanning', 'Mobile Inventory']
    },

    {
        slug: 'year-end-asset-reconciliation',
        title: 'Your Year-End Asset Reconciliation & Field Glow Guide',
        category: 'Asset Tracking',
        excerpt: 'A practical guide to preparing asset records and verifying business equipment.',
        image: '/img/blog/year-end-assets.png', 
        date: '02 Nov 2024',
        readTime: '7 min read',
        documentId: 'DOC-243',
        author: 'Clara Bennett',
        authorInitials: 'CB',

        lead: 'A year-end asset review helps businesses understand what they own and where their equipment is located.',
        introduction: 'Assets frequently move between employees, departments, and locations. Without regular updates, asset records can become outdated and difficult to rely on.',

        keyTakeaway: 'Compare your asset records with physical equipment and update verified discrepancies.',
        sections: [
            {
                heading: 'Why asset records become outdated',
                paragraphs: [
                    'Equipment moves between employees and locations throughout the year.',
                    'When transfers are not recorded, businesses can lose visibility into asset ownership and location.'
                ]
            },
            {
                heading: 'Preparing for reconciliation',
                paragraphs: [
                    'Collect your existing asset records and organize them into practical categories.',
                    'Verify each asset physically and compare its details with the recorded information.'
                ]
            }
        ],
        factors: [
            {
                title: 'Asset Identification',
                description: 'Use unique identifiers to distinguish individual assets.'
            },
            {
                title: 'Current Location',
                description: 'Keep the location of each asset accurate.'
            }
        ],
        quote: 'An asset register is only useful when its information stays up to date.',
        quoteAuthor: 'Clara Bennett',
        chartTitle: 'Asset Reconciliation Process',
        chartDescription: 'Review records, verify equipment, and resolve discrepancies.',
        chartDelta: 'Maintain reliable asset information.',
        checklistTitle: 'Year-End Review Checklist',
        checklist: [
            {
                title: 'Collect asset records',
                description: 'Bring together your existing equipment records.'
            },
            {
                title: 'Verify physical assets',
                description: 'Confirm the location and condition of each asset.'
            }
        ],
        conclusion: 'A structured reconciliation process helps businesses maintain more reliable asset records.',
        tags: ['Asset Tracking', 'Reconciliation']
    },

    {
        slug: 'paper-pick-lists-high-throughput',
        title: 'The Hidden Cost of Paper Pick Lists in High-Throughput Hubs',
        category: 'Warehouse Ops',
        excerpt: 'Discover how digital workflows can improve warehouse picking processes.',
        image: '/img/blog/paper-pick-lists.png',
        date: '18 Nov 2024',
        readTime: '9 min read',
        documentId: 'DOC-244',
        author: 'Marcus Kross',
        authorInitials: 'MK',

        lead: 'Paper pick lists may seem simple, but they can create challenges as warehouse operations grow.',
        introduction: 'Picking requires employees to identify the right products, quantities, and storage locations. Paper-based processes can become difficult to manage when inventory and order volumes increase.',

        keyTakeaway: 'Organized inventory records and digital workflows can simplify picking activities.',
        sections: [
            {
                heading: 'Challenges with paper pick lists',
                paragraphs: [
                    'Printed lists can become outdated when inventory quantities or locations change.',
                    'Handwritten updates may also introduce errors when information is transferred into another system.'
                ]
            },
            {
                heading: 'Moving toward digital picking',
                paragraphs: [
                    'Digital workflows make inventory information easier to access during picking.',
                    'Barcode scanning can help employees identify the correct products before recording movements.'
                ]
            }
        ],
        factors: [
            {
                title: 'Item Identification',
                description: 'Use clear product names and unique identifiers.'
            },
            {
                title: 'Storage Locations',
                description: 'Maintain consistent location information.'
            }
        ],
        quote: 'A good picking process makes the right item easy to identify and locate.',
        quoteAuthor: 'Marcus Kross',
        chartTitle: 'Paper vs Digital Picking',
        chartDescription: 'Compare the workflows based on your warehouse requirements.',
        chartDelta: 'Improve picking visibility.',
        checklistTitle: 'Picking Workflow Checklist',
        checklist: [
            {
                title: 'Standardize product names',
                description: 'Use consistent names and identifiers.'
            },
            {
                title: 'Organize storage locations',
                description: 'Make locations easy for employees to understand.'
            }
        ],
        conclusion: 'A well-organized picking process helps warehouse teams reduce confusion and maintain consistent inventory records.',
        tags: ['Warehouse Ops', 'Picking']
    },

    {
        slug: 'qr-codes-vs-gs1-128',
        title: 'QR Codes vs. GS1-128: Demystifying Barcode Standards for Facilities',
        category: 'Barcode Tech',
        excerpt: 'Understand the differences between QR codes and GS1-128 barcodes.',
        image: '/img/blog/qr-codes.png',
        date: '29 Nov 2024',
        readTime: '15 min read',
        documentId: 'DOC-245',
        author: 'Devin Leung',
        authorInitials: 'DL',

        lead: 'Different barcode formats serve different purposes. Understanding their capabilities helps businesses choose the right identification method.',
        introduction: 'QR codes and GS1-128 are used in different inventory and supply-chain applications. Both help connect physical products with information, but their structure and intended uses differ.',

        keyTakeaway: 'Select barcode formats based on your data requirements and compatibility needs.',
        sections: [
            {
                heading: 'Understanding QR codes',
                paragraphs: [
                    'QR codes are two-dimensional barcodes that can store information such as text and URLs.',
                    'They can be scanned using many modern smartphone cameras.'
                ]
            },
            {
                heading: 'Understanding GS1-128',
                paragraphs: [
                    'GS1-128 supports structured data using GS1 application identifiers.',
                    'It is commonly used in logistics and supply-chain identification.'
                ]
            }
        ],
        factors: [
            {
                title: 'Data Requirements',
                description: 'Determine what information your barcode needs to represent.'
            },
            {
                title: 'Compatibility',
                description: 'Check the scanning equipment and software used by your team.'
            }
        ],
        quote: 'Choose a barcode according to the information your workflow needs.',
        quoteAuthor: 'Devin Leung',
        chartTitle: 'QR Codes vs GS1-128',
        chartDescription: 'Compare their structure and practical applications.',
        chartDelta: 'Choose the appropriate identification format.',
        checklistTitle: 'Barcode Selection Checklist',
        checklist: [
            {
                title: 'Define identification needs',
                description: 'Decide which products or assets need labels.'
            },
            {
                title: 'Check scanning compatibility',
                description: 'Test the format with your existing devices.'
            }
        ],
        conclusion: 'Understanding barcode standards makes it easier to build a consistent identification process.',
        tags: ['QR Codes', 'GS1-128']
    },

    {
        slug: 'zero-friction-tool-tracking',
        title: 'Zero-Friction Tool Tracking: Keeping Work Crews Accountable Across Sites',
        category: 'Asset Tracking',
        excerpt: 'Learn how to maintain tool accountability across teams and work locations.',
        image: '/img/blog/tool-tracking.png',
        date: '08 Dec 2024',
        readTime: '8 min read',
        documentId: 'DOC-246',
        author: 'Sara Thorne',
        authorInitials: 'ST',

        lead: 'Tools move between employees and jobsites every day. Maintaining clear records helps teams understand where equipment is located.',
        introduction: 'Businesses that manage shared tools often face difficulties tracking assignments, returns, and equipment locations. A consistent tracking process can make these activities easier.',

        keyTakeaway: 'Track tool identification, current location, and employee responsibility.',
        sections: [
            {
                heading: 'Why tool tracking matters',
                paragraphs: [
                    'Shared equipment can move between employees and locations without a consistent handover record.',
                    'This makes it harder to locate tools and understand who is responsible for them.'
                ]
            },
            {
                heading: 'Creating a simple tracking process',
                paragraphs: [
                    'Give every tool a unique identifier and maintain a record of its current location.',
                    'Record assignments and returns so employees can understand which equipment is available.'
                ]
            }
        ],
        factors: [
            {
                title: 'Unique Identification',
                description: 'Assign a distinct identifier to every tool.'
            },
            {
                title: 'Employee Responsibility',
                description: 'Record who currently has the equipment.'
            }
        ],
        quote: 'Good tool tracking makes equipment easier to locate and manage.',
        quoteAuthor: 'Sara Thorne',
        chartTitle: 'Tool Tracking Lifecycle',
        chartDescription: 'Follow equipment from assignment through return and verification.',
        chartDelta: 'Improve equipment visibility.',
        checklistTitle: 'Tool Tracking Checklist',
        checklist: [
            {
                title: 'Create a tool inventory',
                description: 'Record all equipment managed by your team.'
            },
            {
                title: 'Record assignments',
                description: 'Track who has each tool and where it is being used.'
            }
        ],
        conclusion: 'A simple tool tracking process helps teams maintain accountability and improve equipment visibility.',
        tags: ['Tool Tracking', 'Asset Management']
    }
]

export const getArticleBySlug = (
    slug: string,
): ArticleData | undefined => {
    return articles.find((article) => article.slug === slug)
}

/*
 * These helpers use the main blog post data so that the article page
 * can still use the same ordering and article cards as the blog listing.
 */


export const getPreviousArticle = (
    slug: string,
): BlogPost | undefined => {
    const index = articles.findIndex(
        (article) => article.slug === slug,
    )

    if (index <= 0) return undefined

    return articles[index - 1]
}

export const getNextArticle = (
    slug: string,
): BlogPost | undefined => {
    const index = articles.findIndex(
        (article) => article.slug === slug,
    )

    if (index === -1 || index >= articles.length - 1) {
        return undefined
    }

    return articles[index + 1]
}

export const getRecommendedArticles = (
    slug: string,
    limit = 3,
): BlogPost[] => {
    return articles
        .filter((article) => article.slug !== slug)
        .slice(0, limit)
}
