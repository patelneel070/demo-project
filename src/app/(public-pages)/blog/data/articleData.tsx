import { blogPosts, type BlogPost } from './BlogData'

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
        image: '/img/blog/cycle-counting.jpg',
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
    const index = blogPosts.findIndex((post) => post.slug === slug)

    if (index <= 0) {
        return undefined
    }

    return blogPosts[index - 1]
}

export const getNextArticle = (
    slug: string,
): BlogPost | undefined => {
    const index = blogPosts.findIndex((post) => post.slug === slug)

    if (index === -1 || index >= blogPosts.length - 1) {
        return undefined
    }

    return blogPosts[index + 1]
}

export const getRecommendedArticles = (
    slug: string,
    limit = 3,
): BlogPost[] => {
    return blogPosts
        .filter((post) => post.slug !== slug)
        .slice(0, limit)
}