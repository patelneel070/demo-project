
'use client'

import { useMemo, useState } from 'react'

import NavigationBar from '../invenka/components/NavigationBar'
import LandingFooter from '../invenka/components/LandingFooter'

import BlogHero from './components/BlogHero'
import BlogCategories from './components/BlogCategories'
import BlogGrid from './components/BlogGrid'

import { blogPosts } from './data/BlogData'

const BlogPage = () => {
    const [activeCategory, setActiveCategory] = useState('All')

    const filteredPosts = useMemo(() => {
        if (activeCategory === 'All') {
            return blogPosts
        }

        return blogPosts.filter((post) =>
            post.category.includes(activeCategory),
        )
    }, [activeCategory])

    return (
        <main className="min-h-screen bg-gray-50">
            <NavigationBar />

            <BlogHero />

            <BlogCategories
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            <BlogGrid posts={filteredPosts} />

            <LandingFooter />
        </main>
    )
}

export default BlogPage
