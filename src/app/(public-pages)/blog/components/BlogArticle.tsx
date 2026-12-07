'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { ArticleData } from '../data/articleData'
import type { BlogPost } from '../data/BlogData'
import Breadcrumb from '@/components/invenka/shared/Breadcrumb'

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
    return (
        <article className="bg-white pt-14 text-gray-900 sm:pt-12 lg:pt-16">

            {/* Breadcrumb */}
            <div className="mx-auto flex w-full max-w-7xl items-center px-4 pt-4 pt-8 lg:pt-6 sm:px-6 lg:px-8">
                <Breadcrumb items={[
                    {label: 'Home', href: '/invenka'},
                    { label: 'Blog', href: '/blog' },
                    { label: article.title},
                ]} />
            </div>

            {/* Article Header */}
            <header className="bg-white">
                <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
                    <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl">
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

                <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-12">

                    <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="font-medium text-[#2a7f7a]">
                            {article.category}
                        </span>

                        <span className="text-gray-300">•</span>

                        <span className="text-gray-500">
                            {article.date}
                        </span>
                    </div>

                    <h1 className="mt-5 font-[var(--font-poppins)] text-3xl font-semibold leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
                        {article.title}
                    </h1>

                    <div className="mt-6 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2a7f7a] text-xs font-semibold text-white">
                            {article.authorInitials}
                        </div>

                        <div>
                            <p className="text-sm font-medium text-gray-900">
                                {article.author}
                            </p>

                            <p className="text-xs text-gray-500">
                                {article.documentId}
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Article Content */}
            <div className="mx-auto max-w-4xl px-5 pb-6 sm:px-8">

                {/* Lead */}
                {article.lead && (
                    <p className="font-[var(--font-poppins)] text-lg font-medium leading-8 text-gray-800 sm:text-xl">
                        {article.lead}
                    </p>
                )}

                {/* Introduction */}
                {article.introduction && (
                    <p className="mt-6 text-base leading-8 text-gray-600">
                        {article.introduction}
                    </p>
                )}

                {/* Main Sections */}
                {article.sections?.map((section, index) => (
                    <section key={index} className="mt-10">

                        <h2 className="font-[var(--font-poppins)] text-xl font-semibold leading-8 text-gray-950 sm:text-2xl">
                            {section.heading}
                        </h2>

                        <div className="mt-4 space-y-5">
                            {section.paragraphs?.map((paragraph, paragraphIndex) => (
                                <p
                                    key={paragraphIndex}
                                    className="text-base leading-8 text-gray-600"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                    </section>
                ))}

                {/* Conclusion */}
                {article.conclusion && (
                    <section className="mt-10">
                        <h2 className="font-[var(--font-poppins)] text-xl font-semibold text-gray-950 sm:text-2xl">
                            Conclusion
                        </h2>

                        <p className="mt-4 text-base leading-8 text-gray-600">
                            {article.conclusion}
                        </p>
                    </section>
                )}

            </div>

            {/* Previous / Next */}
            {(previousArticle || nextArticle) && (
                <nav className="mx-auto mt-8 flex max-w-4xl justify-between gap-6 border-t border-gray-200 px-5 py-6 sm:px-8">

                    <div className="max-w-[48%]">
                        {previousArticle && (
                            <Link
                                href={`/blog/${previousArticle.slug}`}
                                className="text-sm text-gray-500 hover:text-[#2a7f7a]"
                            >
                                ← Previous Article

                                <p className="mt-2 font-medium text-gray-900">
                                    {previousArticle.title}
                                </p>
                            </Link>
                        )}
                    </div>

                    <div className="max-w-[48%] text-right">
                        {nextArticle && (
                            <Link
                                href={`/blog/${nextArticle.slug}`}
                                className="text-sm text-gray-500 hover:text-[#2a7f7a]"
                            >
                                Next Article →

                                <p className="mt-2 font-medium text-gray-900">
                                    {nextArticle.title}
                                </p>
                            </Link>
                        )}
                    </div>

                </nav>
            )}

            {/* Recommended Articles */}
            {recommendedArticles.length > 0 && (
                <section className="mx-auto max-w-5xl border-t border-gray-200 px-5 pt-10 sm:px-8">

                    <h2 className="font-[var(--font-poppins)] text-xl font-semibold text-gray-950">
                        More Articles
                    </h2>

                    <ul className="mt-5 space-y-3">
                        {recommendedArticles.map((post) => (
                            <li key={post.slug}>
                                <Link
                                    href={`/blog/${post.slug}`}
                                    className="text-sm font-medium text-gray-700 hover:text-[#2a7f7a]"
                                >
                                    {post.title} →
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link
                        href="/blog"
                        className="mt-8 inline-block text-sm font-semibold text-[#2a7f7a] hover:underline"
                    >
                        View All Blog Articles →
                    </Link>

                </section>
            )}

        </article>
    )
}

export default BlogArticle