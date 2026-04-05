import React from 'react'
import { Article } from '@/lib/constants'
import ArticleCardGrid from './ArticleCardGrid'

interface SimilarArticlesProps {
    articles: Article[]
}

const SimilarArticles: React.FC<SimilarArticlesProps> = ({ articles }) => {
    return (
        <section className=" border-t border-gray-100 pt-8 sm:pt-12">
            <h2 className="text-base sm:text-2xl font-semibold text-black mb-6 sm:mb-8">Similar Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((sa) => (
                    <ArticleCardGrid key={sa.id} article={sa} />
                ))}
            </div>
        </section>
    )
}

export default SimilarArticles
