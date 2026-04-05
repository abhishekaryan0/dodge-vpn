'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import { ALL_ARTICLES, ARTICLE_CATEGORIES } from '@/lib/constants'
import Heading from '../global/Heading'
import ArticleCardGrid from './ArticleCardGrid'

const SearchByCategories = () => {
    const [selectedCategory, setSelectedCategory] = useState('All Categories')
    const [currentPage, setCurrentPage] = useState(1)
    const articlesPerPage = 9

    // Filter articles by category
    const filteredArticles = selectedCategory === 'All Categories'
        ? ALL_ARTICLES
        : ALL_ARTICLES.filter(article => article.category === selectedCategory)

    // Calculate pagination
    const indexOfLastArticle = currentPage * articlesPerPage
    const indexOfFirstArticle = indexOfLastArticle - articlesPerPage
    const currentArticles = filteredArticles.slice(indexOfFirstArticle, indexOfLastArticle)
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage)

    return (
        <section className="max-w-350 mx-auto px-4 2xl:px-0 flex flex-col gap-4 sm:gap-8">
            <Heading sectionTitle='Search by Categories' />

            {/* Category Pills */}
            <div className="flex overflow-x-auto whitespace-nowrap scrollbar-hide sm:gap-3 gap-2 pb-2">
                {ARTICLE_CATEGORIES.map((category) => (
                    <button
                        key={category}
                        onClick={() => {
                            setSelectedCategory(category)
                            setCurrentPage(1)
                        }}
                        className={`sm:px-6 sm:py-2 px-3 py-1.5 sm:text-xl text-sm rounded-full font-normal transition-all ${selectedCategory === category
                            ? 'bg-purple-600 text-white'
                            : 'bg-white text-black border border-gray-300 hover:border-purple-600'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 sm:mb-12">
                {currentArticles.map((article) => (
                    <ArticleCardGrid key={article.id} article={article} />
                ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                    {/* Previous Button */}
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                        <Icon icon="ph:caret-left" className="w-4 h-4" />
                    </button>

                    {/* Page Numbers */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-8 h-8 flex items-center justify-center rounded-full font-medium transition-all ${currentPage === page
                                ? 'bg-black text-white'
                                : 'border border-gray-300 hover:bg-gray-50'
                                }`}
                        >
                            {page}
                        </button>
                    ))}

                    {/* Dots */}
                    <span className="text-gray-400">...</span>

                    {/* Last Page Number */}
                    <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-50">
                        {totalPages + 2}
                    </button>

                    {/* Next Button */}
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                        <Icon icon="ph:caret-right" className="w-4 h-4" />
                    </button>
                </div>
            )}
        </section>
    )
}

export default SearchByCategories
