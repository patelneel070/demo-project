'use client'

import { blogCategories } from '../data/BlogData'

type BlogCategoriesProps = {
    activeCategory: string
    onCategoryChange: (category: string) => void
}

const BlogCategories = ({
    activeCategory,
    onCategoryChange,
}: BlogCategoriesProps) => {
    return (
        <section className="border-y border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto px-4 py-5 sm:px-6 lg:px-8">
                {blogCategories.map((category) => {
                    const active = category === activeCategory

                    return (
                        <button
                            key={category}
                            type="button"
                            onClick={() => onCategoryChange(category)}
                            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                                active
                                    ? 'bg-[#2a7f7a] text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-[#2a7f7a]/10 hover:text-[#2a7f7a]'
                            }`}
                        >
                            {category}
                        </button>
                    )
                })}
            </div>
        </section>
    )
}

export default BlogCategories