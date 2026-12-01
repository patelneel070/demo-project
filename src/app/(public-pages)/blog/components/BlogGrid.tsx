'use client'

import BlogCard from './BlogCard'
import type { BlogPost } from '../data/BlogData'

type BlogGridProps = {
    posts: BlogPost[]
}

const BlogGrid = ({ posts }: BlogGridProps) => {
    return (
        <section className="bg-gray-50 py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <BlogCard key={post.slug} post={post} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BlogGrid