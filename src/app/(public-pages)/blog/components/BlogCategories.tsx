
'use client'

import { useState } from 'react'
import { blogCategories, blogIndustries } from '../data/BlogData'

type BlogCategoriesProps = {
    activeCategory: string
    onCategoryChange: (category: string) => void
}

const BlogCategories = ({
    activeCategory,
    onCategoryChange,
}: BlogCategoriesProps) => {
    const [isIndustryOpen, setIsIndustryOpen] = useState(false)

    const isIndustryActive = blogIndustries.includes(activeCategory)

    const buttonClass = (active: boolean) =>
        `whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
            active
                ? 'bg-[#2a7f7a] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-[#2a7f7a]/10 hover:text-[#2a7f7a]'
        }`

    return (
        <section className="relative z-20 border-y border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-5 sm:px-6 lg:px-8">

                {/* All Articles */}
                <button
                    type="button"
                    onClick={() => {
                        onCategoryChange('All')
                        setIsIndustryOpen(false)
                    }}
                    className={buttonClass(activeCategory === 'All')}
                >
                    All Articles
                </button>

                {/* Inventory Topics */}
                {blogCategories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        onClick={() => {
                            onCategoryChange(category)
                            setIsIndustryOpen(false)
                        }}
                        className={buttonClass(activeCategory === category)}
                    >
                        {category}
                    </button>
                ))}

                {/* Industries Dropdown */}
                <div
                    className="relative"
                    onMouseEnter={() => setIsIndustryOpen(true)}
                    onMouseLeave={() => setIsIndustryOpen(false)}
                >
                    <button
                        type="button"
                        aria-expanded={isIndustryOpen}
                        onClick={() =>
                            setIsIndustryOpen((current) => !current)
                        }
                        className={`flex items-center gap-2 ${buttonClass(isIndustryActive)}`}
                    >
                        Industries

                        <svg
                            className={`h-4 w-4 transition-transform ${
                                isIndustryOpen ? 'rotate-180' : ''
                            }`}
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        >
                            <path
                                d="m5 7.5 5 5 5-5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    {isIndustryOpen && (
                        <div className="absolute left-0 top-full z-30 w-64 pt-2">
                            <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                                {blogIndustries.map((industry) => (
                                    <button
                                        key={industry}
                                        type="button"
                                        onClick={() => {
                                            onCategoryChange(industry)
                                            setIsIndustryOpen(false)
                                        }}
                                        className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                                            activeCategory === industry
                                                ? 'bg-[#2a7f7a]/10 font-medium text-[#2a7f7a]'
                                                : 'text-gray-700 hover:bg-gray-50 hover:text-[#2a7f7a]'
                                        }`}
                                    >
                                        {industry}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default BlogCategories
