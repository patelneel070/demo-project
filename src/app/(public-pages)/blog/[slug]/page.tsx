'use client'

import { use } from 'react'
import NavigationBar from '../../invenka/components/NavigationBar'
import LandingFooter from '../../invenka/components/LandingFooter'
import BlogArticle from '../components/BlogArticle'

import {
    getArticleBySlug,
    getPreviousArticle,
    getNextArticle,
    getRecommendedArticles,
} from '../data/articleData'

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

    const previousArticle = getPreviousArticle(slug)
    const nextArticle = getNextArticle(slug)
    const recommendedArticles = getRecommendedArticles(slug, 3)

    return (
        <main className="bg-gray-50">
            <NavigationBar />

            <BlogArticle
                article={article}
                previousArticle={previousArticle}
                nextArticle={nextArticle}
                recommendedArticles={recommendedArticles}
            />

            <LandingFooter />
        </main>
    )
}

export default BlogArticlePage