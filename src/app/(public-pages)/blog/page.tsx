
'use client'

import { useMemo, useState } from 'react'

import NavigationBar from '../invenka/components/NavigationBar'
import LandingFooter from '../invenka/components/LandingFooter'

import BlogHero from './components/BlogHero'
import BlogCategories from './components/BlogCategories'
import BlogGrid from './components/BlogGrid'

import { blogPosts } from './data/BlogData'

const POSTS_PER_PAGE = 9

const BlogPage = () => {
    const [activeCategory, setActiveCategory] = useState('All')
    const [currentPage, setCurrentPage] = useState(1)

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category)
        setCurrentPage(1)
    }

    const filteredPosts = useMemo(() => {
        if (activeCategory === 'All') {
            return blogPosts
        }

        return blogPosts.filter((post) => {
            const matchesTopic = post.category === activeCategory

            const matchesIndustry =
                post.industries?.includes(activeCategory) ?? false

            return matchesTopic || matchesIndustry
        })
    }, [activeCategory])

    const totalPages = Math.ceil(
        filteredPosts.length / POSTS_PER_PAGE,
    )

    const paginatedPosts = useMemo(() => {
        const startIndex = (currentPage - 1) * POSTS_PER_PAGE

        return filteredPosts.slice(
            startIndex,
            startIndex + POSTS_PER_PAGE,
        )
    }, [filteredPosts, currentPage])

    return (
        <main className="min-h-screen bg-gray-50">
            <NavigationBar />

            <BlogHero />

            <BlogCategories
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
            />

            <BlogGrid
                posts={paginatedPosts}
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />

            <LandingFooter />
        </main>
    )
}

export default BlogPage
