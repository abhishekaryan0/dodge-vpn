import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Article } from '@/lib/constants'

interface ArticleCardSmallProps {
    article: Article
}

const ArticleCardSmall: React.FC<ArticleCardSmallProps> = ({ article }) => {
    return (
        <Link
            href={`/news-and-insights/${article.slug}`}
            className="group flex gap-4 items-start bg-white transition-all"
        >
            <div className="relative w-24 h-20 sm:w-32 sm:h-24 shrink-0 overflow-hidden rounded-lg">
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            <div className="flex flex-col gap-1 py-1">
                <p className="text-[10px] sm:text-xs text-gray-500 font-medium">{article.date}</p>
                <h4 className="text-xs sm:text-sm font-medium text-black group-hover:text-purple-600 transition-colors line-clamp-2 leading-snug">
                    {article.title}
                </h4>
                <p className="hidden sm:line-clamp-2 text-[10px] text-gray-500 leading-tight">
                    {article.excerpt}
                </p>
            </div>
        </Link>
    )
}

export default ArticleCardSmall
