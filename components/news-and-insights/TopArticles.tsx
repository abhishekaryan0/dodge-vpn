import Image from 'next/image'
import { TOP_ARTICLES } from '@/lib/constants'
import Heading from '../global/Heading'
import ArticleCardSmall from './ArticleCardSmall'

const TopArticles = () => {
    // First article is the main featured article
    const featuredArticle = TOP_ARTICLES[0]
    // Rest are the sidebar articles
    const sideArticles = TOP_ARTICLES.slice(1, 4)

    return (
        <section className="max-w-350 mx-auto px-4 2xl:px-0 flex flex-col sm:gap-8 gap-4 overflow-hidden">
            <div>
                <Heading sectionTitle='Top Articles' />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 sm:gap-6 gap-2">
                {/* Featured Article - Large on Left */}
                <div
                    className="col-span-3 bg-white rounded-lg overflow-hidden"
                >
                    <div className="relative h-64 lg:h-96">
                        <Image
                            src={featuredArticle.image}
                            alt={featuredArticle.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="p-2 sm:p-6">
                        <p className="text-sm text-gray-500 mb-2">{featuredArticle.date}</p>
                        <h3 className="sm:text-xl text-base font-medium text-black mb-2 sm:mb-3">
                            {featuredArticle.title}
                        </h3>
                        <p className="text-black sm:mb-4 sm:text-base text-sm">
                            {featuredArticle.excerpt}
                        </p>
                    </div>
                </div>

                {/* Side Articles - Stacked on Right */}
                <div
                    className="col-span-2 flex flex-col sm:gap-6 gap-2"
                >
                    {sideArticles.map((article) => (
                        <ArticleCardSmall key={article.id} article={article} />
                    ))}
                </  div>
            </div>
        </section>
    )
}

export default TopArticles
