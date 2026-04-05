import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Article } from '@/lib/constants'

interface ArticleCardGridProps {
    article: Article
}

const ArticleCardGrid: React.FC<ArticleCardGridProps> = ({ article }) => {
    return (
        <Link
            href={`/news-and-insights/${article.slug}`}
            className="group flex flex-col gap-4 bg-white rounded-lg overflow-hidden transition-all hover:translate-y-[-4px]"
        >
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl">
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-xs text-gray-500 font-medium">{article.date}</p>
                <h3 className="text-base font-medium text-black group-hover:text-purple-600 transition-colors line-clamp-2">
                    {article.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                    {article.excerpt}
                </p>
            </div>
        </Link>
    )
}

export default ArticleCardGrid
