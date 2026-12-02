'use client'

// import { useMemo, useState } from 'react'

// import NavigationBar from '../invenka/components/NavigationBar'
// import LandingFooter from '../invenka/components/LandingFooter'

// import BlogHero from './components/BlogHero'
// import BlogCategories from './components/BlogCategories'
// import FeaturedBlog from './components/FeaturedBlog'
// import BlogGrid from './components/BlogGrid'
// import BlogResources from './components/BlogResources'

// import { blogPosts } from './data/BlogData'

const BlogPage = () => {
    // const [activeCategory, setActiveCategory] = useState('All Dispatch')

    // const filteredPosts = useMemo(() => {
    //     if (activeCategory === 'All Dispatch') {
    //         return blogPosts
    //     }

    //     if (activeCategory === 'Barcode & QR') {
    //         return blogPosts.filter(
    //             (post) => post.category === 'Barcode Tech',
    //         )
    //     }

    //     return blogPosts.filter(
    //         (post) => post.category === activeCategory,
    //     )
    // }, [activeCategory])

    // const featuredPost = blogPosts.find((post) => post.featured)

    return (
        <main className="min-h-screen bg-gray-50">
            {/* <NavigationBar />

            <BlogHero />

            <BlogCategories
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            {featuredPost && activeCategory === 'All Dispatch' && (
                <FeaturedBlog post={featuredPost} />
            )}

            <BlogGrid posts={filteredPosts} />

            <BlogResources />

            <LandingFooter /> */}
        </main>
    )
}

export default BlogPage