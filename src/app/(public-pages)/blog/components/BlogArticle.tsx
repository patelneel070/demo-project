'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { ArticleData } from '../data/articleData'
import type { BlogPost } from '../data/BlogData'

type BlogArticleProps = {
    article: ArticleData
    previousArticle?: BlogPost
    nextArticle?: BlogPost
    recommendedArticles?: BlogPost[]
}

const BlogArticle = ({
    article,
    previousArticle,
    nextArticle,
    recommendedArticles = [],
}: BlogArticleProps) => {
    const [readingProgress, setReadingProgress] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY
            const documentHeight =
                document.documentElement.scrollHeight - window.innerHeight

            const progress =
                documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0

            setReadingProgress(Math.min(100, Math.max(0, progress)))
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll()

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <article className="bg-gray-50 text-gray-900">
            {/* Reading Progress */}
            <div className="fixed left-0 top-0 z-[60] h-1 w-full bg-transparent">
                <div
                    className="h-full bg-[#2a7f7a] transition-[width] duration-100"
                    style={{ width: `${readingProgress}%` }}
                />
            </div>

            {/* Breadcrumb / Back */}
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex w-full max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8">
                    <Link
                        href="/blog"
                        className="text-sm font-medium text-gray-600 transition-colors hover:text-[#2a7f7a]"
                    >
                        ← Back to Blog
                    </Link>

                    <span className="mx-3 text-gray-300">/</span>

                    <span className="truncate text-sm text-gray-500">
                        {article.category}
                    </span>
                </div>
            </div>

            {/* Article Hero */}
            <section className="bg-white">
                <div className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
                    <div className="relative aspect-[16/7] w-full overflow-hidden rounded-2xl">
                        <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 1280px) 100vw, 1280px"
                        />
                    </div>
                </div>

                {/* Article Heading */}
                <div className="mx-auto max-w-4xl px-4 py-10 text-center sm:px-6 lg:py-14">
                    <div className="mb-5 flex flex-wrap items-center justify-center gap-3 text-sm">
                        <span className="rounded-full bg-[#2a7f7a]/10 px-4 py-1.5 font-semibold text-[#2a7f7a]">
                            {article.category}
                        </span>

                        <span className="text-gray-500">
                            {article.readTime}
                        </span>

                        <span className="text-gray-300">•</span>

                        <span className="text-gray-500">
                            {article.date}
                        </span>
                    </div>

                    <h1 className="font-[var(--font-poppins)] text-3xl font-semibold leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
                        {article.title}
                    </h1>

                    <div className="mt-7 flex items-center justify-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2a7f7a] text-sm font-semibold text-white">
                            {article.authorInitials}
                        </div>

                        <div className="text-left">
                            <p className="text-sm font-semibold text-gray-900">
                                {article.author}
                            </p>

                            <p className="text-xs text-gray-500">
                                {article.documentId}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Article Content */}
            <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
                {/* Lead */}
                <p className="font-[var(--font-poppins)] text-xl font-medium leading-9 text-gray-800 sm:text-2xl sm:leading-10">
                    {article.lead}
                </p>

                {/* Introduction */}
                <div className="mt-8 space-y-5 text-base leading-8 text-gray-600">
                    <p>{article.introduction}</p>
                </div>

                {/* Key Takeaway */}
                <div className="my-10 rounded-2xl border border-[#2a7f7a]/20 bg-[#2a7f7a]/5 p-6 sm:p-8">
                    <div className="mb-3 flex items-center gap-2">
                        <span className="text-lg font-bold text-[#2a7f7a]">
                            Key Takeaway
                        </span>
                    </div>

                    <p className="text-lg font-medium leading-8 text-gray-800">
                        {article.keyTakeaway}
                    </p>

                    {article.keyTakeawaySource && (
                        <p className="mt-4 text-sm text-gray-500">
                            {article.keyTakeawaySource}
                        </p>
                    )}
                </div>

                {/* Main Sections */}
                {article.sections?.map((section, index) => (
                    <section key={index} className="mt-12">
                        <h2 className="font-[var(--font-poppins)] text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl">
                            {section.heading}
                        </h2>

                        <div className="mt-5 space-y-5 text-base leading-8 text-gray-600">
                            {section.paragraphs?.map((paragraph, paragraphIndex) => (
                                <p key={paragraphIndex}>{paragraph}</p>
                            ))}
                        </div>
                    </section>
                ))}

                {/* Factors */}
                {article.factors?.length > 0 && (
                    <section className="mt-12">
                        <div className="grid gap-5 md:grid-cols-3">
                            {article.factors.map((factor, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                                >
                                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#2a7f7a]/10 text-sm font-bold text-[#2a7f7a]">
                                        {index + 1}
                                    </div>

                                    <h3 className="font-[var(--font-poppins)] text-lg font-semibold text-gray-950">
                                        {factor.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-600">
                                        {factor.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Quote */}
                {article.quote && (
                    <blockquote className="my-12 border-l-4 border-[#2a7f7a] py-2 pl-6">
                        <p className="text-xl font-medium italic leading-9 text-gray-800 sm:text-2xl">
                            “{article.quote}”
                        </p>

                        {article.quoteAuthor && (
                            <footer className="mt-4 text-sm font-semibold text-gray-500">
                                — {article.quoteAuthor}
                            </footer>
                        )}
                    </blockquote>
                )}

                {/* Chart */}
                {article.chartTitle && (
                    <section className="my-12">
                        <h2 className="font-[var(--font-poppins)] text-2xl font-semibold text-gray-950">
                            {article.chartTitle}
                        </h2>

                        {article.chartDescription && (
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                {article.chartDescription}
                            </p>
                        )}

                        <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                            <div className="relative h-64 w-full">
                                <svg
                                    viewBox="0 0 800 300"
                                    className="h-full w-full"
                                    preserveAspectRatio="none"
                                >
                                    {/* Grid */}
                                    <line
                                        x1="60"
                                        y1="30"
                                        x2="60"
                                        y2="250"
                                        stroke="#d1d5db"
                                        strokeWidth="1"
                                    />

                                    <line
                                        x1="60"
                                        y1="250"
                                        x2="760"
                                        y2="250"
                                        stroke="#d1d5db"
                                        strokeWidth="1"
                                    />

                                    <line
                                        x1="60"
                                        y1="195"
                                        x2="760"
                                        y2="195"
                                        stroke="#e5e7eb"
                                        strokeWidth="1"
                                    />

                                    <line
                                        x1="60"
                                        y1="140"
                                        x2="760"
                                        y2="140"
                                        stroke="#e5e7eb"
                                        strokeWidth="1"
                                    />

                                    <line
                                        x1="60"
                                        y1="85"
                                        x2="760"
                                        y2="85"
                                        stroke="#e5e7eb"
                                        strokeWidth="1"
                                    />

                                    {/* Accuracy line */}
                                    <polyline
                                        points="60,210 120,205 180,200 240,188 300,175 360,160 420,145 480,125 540,105 600,90 660,75 720,60 760,52"
                                        fill="none"
                                        stroke="#2a7f7a"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />

                                    {/* Area */}
                                    <polygon
                                        points="60,210 120,205 180,200 240,188 300,175 360,160 420,145 480,125 540,105 600,90 660,75 720,60 760,52 760,250 60,250"
                                        fill="#2a7f7a"
                                        opacity="0.08"
                                    />

                                    {/* Start point */}
                                    <circle
                                        cx="60"
                                        cy="210"
                                        r="5"
                                        fill="#2a7f7a"
                                    />

                                    {/* End point */}
                                    <circle
                                        cx="760"
                                        cy="52"
                                        r="5"
                                        fill="#2a7f7a"
                                    />
                                </svg>
                            </div>

                            {article.chartDelta && (
                                <div className="mt-4 text-center text-sm font-semibold text-[#2a7f7a]">
                                    {article.chartDelta}
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* Checklist */}
                {article.checklist?.length > 0 && (
                    <section className="mt-12">
                        <h2 className="font-[var(--font-poppins)] text-2xl font-semibold text-gray-950 sm:text-3xl">
                            {article.checklistTitle}
                        </h2>

                        {article.checklistIntro && (
                            <p className="mt-4 text-base leading-8 text-gray-600">
                                {article.checklistIntro}
                            </p>
                        )}

                        <div className="mt-6 space-y-4">
                            {article.checklist.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex gap-4 rounded-xl border border-gray-200 bg-white p-5"
                                >
                                    <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2a7f7a]/10">
                                        <svg
                                            viewBox="0 0 20 20"
                                            className="h-4 w-4 text-[#2a7f7a]"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-gray-900">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1 text-sm leading-7 text-gray-600">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Conclusion */}
                <section className="mt-12">
                    <h2 className="font-[var(--font-poppins)] text-2xl font-semibold text-gray-950 sm:text-3xl">
                        Conclusion
                    </h2>

                    <p className="mt-5 text-base leading-8 text-gray-600">
                        {article.conclusion}
                    </p>
                </section>

                {/* Tags */}
                {article.tags?.length > 0 && (
                    <div className="mt-10 flex flex-wrap gap-2 border-t border-gray-200 pt-8">
                        {article.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Like */}
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-[#2a7f7a] hover:text-[#2a7f7a]"
                    >
                        ♡ Like this article
                    </button>
                </div>
            </div>

            {/* Previous / Next */}
            {(previousArticle || nextArticle) && (
                <section className="border-y border-gray-200 bg-white">
                    <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-2 lg:px-8">
                        {previousArticle ? (
                            <Link
                                href={`/blog/${previousArticle.slug}`}
                                className="group rounded-2xl border border-gray-200 p-6 transition-colors hover:border-[#2a7f7a]/40"
                            >
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Previous Article
                                </p>

                                <h3 className="mt-2 font-[var(--font-poppins)] text-lg font-semibold text-gray-900 transition-colors group-hover:text-[#2a7f7a]">
                                    {previousArticle.title}
                                </h3>

                                <p className="mt-3 text-sm text-gray-500">
                                    ← Read previous
                                </p>
                            </Link>
                        ) : (
                            <div />
                        )}

                        {nextArticle && (
                            <Link
                                href={`/blog/${nextArticle.slug}`}
                                className="group rounded-2xl border border-gray-200 p-6 text-right transition-colors hover:border-[#2a7f7a]/40"
                            >
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Next Article
                                </p>

                                <h3 className="mt-2 font-[var(--font-poppins)] text-lg font-semibold text-gray-900 transition-colors group-hover:text-[#2a7f7a]">
                                    {nextArticle.title}
                                </h3>

                                <p className="mt-3 text-sm text-gray-500">
                                    Read next →
                                </p>
                            </Link>
                        )}
                    </div>

                    <div className="pb-10 text-center">
                        <Link
                            href="/blog"
                            className="text-sm font-semibold text-[#2a7f7a] hover:underline"
                        >
                            View All Blog Articles
                        </Link>
                    </div>
                </section>
            )}

            {/* Recommended Articles */}
            {recommendedArticles.length > 0 && (
                <section className="bg-gray-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-8">
                            <p className="text-sm font-semibold uppercase tracking-wider text-[#2a7f7a]">
                                Keep Reading
                            </p>

                            <h2 className="mt-2 font-[var(--font-poppins)] text-2xl font-semibold text-gray-950 sm:text-3xl">
                                Recommended Articles
                            </h2>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            {recommendedArticles.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
                                >
                                    <div className="relative aspect-[16/9] overflow-hidden">
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    </div>

                                    <div className="p-5">
                                        <span className="text-xs font-semibold text-[#2a7f7a]">
                                            {post.category}
                                        </span>

                                        <h3 className="mt-2 font-[var(--font-poppins)] text-lg font-semibold leading-7 text-gray-900 transition-colors group-hover:text-[#2a7f7a]">
                                            {post.title}
                                        </h3>

                                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
                                            {post.excerpt}
                                        </p>

                                        <p className="mt-4 text-xs text-gray-400">
                                            {post.date} · {post.readTime}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </article>
    )
}

export default BlogArticle