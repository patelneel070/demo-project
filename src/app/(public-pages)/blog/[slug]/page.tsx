'use client'

import { use } from 'react'
import NavigationBar from '../../invenka/components/NavigationBar'
import LandingFooter from '../../invenka/components/LandingFooter'
import BlogArticle from '../components/BlogArticle'
import { getArticleBySlug } from '../data/articleData'

const BlogArticlePage = ({
    params,
}: {
    params: Promise<{ slug: string }>
}) => {
    const { slug } = use(params)
    const article = getArticleBySlug(slug)

    if (!article) {
        return <div>Article not found</div>
    }

    return (
        <main className="bg-gray-50">
            <NavigationBar />

            <BlogArticle article={article} />

            <LandingFooter />
        </main>
    )
}

export default BlogArticlePage