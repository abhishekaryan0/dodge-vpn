import TopArticles from '@/components/news-and-insights/TopArticles'
import RecentArticles from '@/components/news-and-insights/RecentArticles'
import SearchByCategories from '@/components/news-and-insights/SearchByCategories'
import { SECTION_GAP } from '@/const/const'

const NewsAndInsightsPage = () => {
    return (
        <main className="">
            <section className={SECTION_GAP}>
                <TopArticles />
            </section>
            <section className={SECTION_GAP}>

                <RecentArticles />
            </section>
            <section className={SECTION_GAP}>
                <SearchByCategories />
            </section>
        </main>
    )
}

export default NewsAndInsightsPage