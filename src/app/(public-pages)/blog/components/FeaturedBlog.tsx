'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { BlogPost } from '../data/BlogData'

type FeaturedBlogProps = {
    post: BlogPost
}

const FeaturedBlog = ({ post }: FeaturedBlogProps) => {
    return (
        <section className="bg-gray-50 pb-8 pt-8 lg:pb-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                    <div className="grid lg:grid-cols-2">
                        {/* Image */}
                        <Link
                            href={`/blog/${post.slug}`}
                            className="relative min-h-[300px] overflow-hidden lg:min-h-[430px]"
                        >
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="object-cover transition-transform duration-500 hover:scale-105"
                            />
                        </Link>

                        {/* Content */}
                        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                            <div className="flex items-center gap-3">
                                <span className="rounded-full bg-[#e6f4f1] px-3 py-1 text-xs font-semibold text-[#144f49]">
                                    {post.category}
                                </span>

                                <span className="text-xs text-gray-500">
                                    {post.readTime}
                                </span>
                            </div>

                            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                                {post.title}
                            </h2>

                            <p className="mt-4 text-base leading-7 text-gray-600">
                                {post.excerpt}
                            </p>

                            <div className="mt-6 flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#144f49] text-xs font-semibold text-white">
                                    {post.authorInitials}
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-gray-900">
                                        {post.author}
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        {post.date}
                                    </p>
                                </div>
                            </div>

                            <Link
                                href={`/blog/${post.slug}`}
                                className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-[#2a7f7a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1f6662]"
                            >
                                Read Article
                                <span>→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FeaturedBlog