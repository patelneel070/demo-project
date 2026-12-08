
import BlogCard from './BlogCard'
import type { BlogPost } from '../data/BlogData'

type BlogGridProps = {
    posts: BlogPost[]
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

const BlogGrid = ({
    posts,
    currentPage,
    totalPages,
    onPageChange,
}: BlogGridProps) => {
    return (
        <section className="bg-gray-50 pt-8 lg:pt-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Blog Cards */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <BlogCard key={post.slug} post={post} />
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-12 flex items-center justify-center gap-2">
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => onPageChange(currentPage - 1)}
                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1,
                        ).map((page) => (
                            <button
                                key={page}
                                type="button"
                                onClick={() => onPageChange(page)}
                                className={`h-10 min-w-10 rounded-lg px-3 text-sm font-medium transition-colors ${
                                    currentPage === page
                                        ? 'bg-[#2a7f7a] text-white'
                                        : 'border border-gray-200 text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() => onPageChange(currentPage + 1)}
                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}

export default BlogGrid
