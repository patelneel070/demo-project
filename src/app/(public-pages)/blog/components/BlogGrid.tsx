'use client'

import BlogCard from './BlogCard'
import type { BlogPost } from '../data/BlogData'

type BlogGridProps = {
    posts: BlogPost[]
}

const BlogGrid = ({ posts }: BlogGridProps) => {
    return (
        <section className="bg-gray-50 pt-8 lg:pt-12">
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