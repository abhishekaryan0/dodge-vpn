import { RECENT_ARTICLES } from '@/lib/constants'
import Heading from '../global/Heading'
import ArticleCardGrid from './ArticleCardGrid'

const RecentArticles = () => {
    return (
        <section className="max-w-350 mx-auto px-4 2xl:px-0 flex flex-col sm:gap-8 gap-4 ">
            <Heading sectionTitle='Recent Articles' />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {RECENT_ARTICLES.map((article) => (
                    <ArticleCardGrid key={article.id} article={article} />
                ))}
            </div>
        </section>
    )
}

export default RecentArticles
