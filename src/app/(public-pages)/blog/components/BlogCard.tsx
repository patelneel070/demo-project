'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { BlogPost } from '../data/BlogData'

type BlogCardProps = {
    post: BlogPost
}

const BlogCard = ({ post }: BlogCardProps) => {
    return (
        <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
            {/* Image */}
            <Link
                href={`/blog/${post.slug}`}
                className="block overflow-hidden"
            >
                <div className="relative aspect-[16/9] w-full">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
            </Link>

            {/* Content */}
            <div className="p-6">
                {/* Category */}
                <span className="inline-flex rounded-full bg-[#2a7f7a]/10 px-3 py-1 text-xs font-medium text-[#2a7f7a]">
                    {post.category}
                </span>

                {/* Title */}
                <Link href={`/blog/${post.slug}`}>
                    <h2 className="mt-4 text-xl font-semibold leading-tight text-gray-900 transition-colors duration-200 group-hover:text-[#2a7f7a] dark:text-white">
                        {post.title}
                    </h2>
                </Link>

                {/* Description */}
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {post.excerpt}
                </p>

                {/* Meta */}
                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-500">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                </div>

                {/* Read article */}
                <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2a7f7a] transition-all duration-200 hover:gap-3"
                >
                    Read article
                    <span aria-hidden="true">→</span>
                </Link>
            </div>
        </article>
    )
}

export default BlogCard