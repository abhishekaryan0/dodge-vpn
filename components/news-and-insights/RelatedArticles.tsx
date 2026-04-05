import React from 'react'
import { Article } from '@/lib/constants'
import ArticleCardSmall from './ArticleCardSmall'

interface RelatedArticlesProps {
    articles: Article[]
}

const RelatedArticles: React.FC<RelatedArticlesProps> = ({ articles }) => {
    return (
        <div className="flex flex-col gap-6">
            <h3 className="text-base sm:text-xl font-semibold text-black">Related Articles</h3>
            <div className="flex flex-col sm:gap-4 gap-2">
                {articles.map((ra) => (
                    <ArticleCardSmall key={ra.id} article={ra} />
                ))}
            </div>
        </div>
    )
}

export default RelatedArticles
