'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Icon } from '@iconify/react'
import { ALL_ARTICLES, TOP_ARTICLES, RECENT_ARTICLES } from '@/lib/constants'
import Heading from '@/components/global/Heading'
import SecurePrivacy from '@/components/news-and-insights/SecurePrivacy'
import RelatedArticles from '@/components/news-and-insights/RelatedArticles'
import SimilarArticles from '@/components/news-and-insights/SimilarArticles'

const BlogDetailsPage = () => {
    const params = useParams()
    const slug = params.slug

    // Find the article by slug from all available lists.
    const allAvailableArticles = [...TOP_ARTICLES, ...RECENT_ARTICLES, ...ALL_ARTICLES]
    const article = allAvailableArticles.find(a => a.slug === slug) || TOP_ARTICLES[0]

    // Sidebar: Related Articles (3 from TOP_ARTICLES)
    const relatedArticles = TOP_ARTICLES.slice(0, 3)

    // Bottom: Similar Articles (3 from RECENT_ARTICLES)
    const similarArticles = RECENT_ARTICLES.slice(0, 3)

    return (
        <main className=" bg-white sm:pt-10 pt-4 sm:pb-32 pb-16">
            <div className="max-w-350 mx-auto px-4 2xl:px-0">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-3 sm:mb-8">
                    <Link href="/news-and-insights" className="hover:text-purple-600 transition-colors">News & Blogs</Link>
                    <Icon icon="ph:caret-right" className="w-3 h-3" />
                    <span className="text-gray-900 font-medium truncate max-w-[200px] sm:max-w-none">{article.title}</span>
                </nav>

                {/* Header */}
                <Heading sectionTitle={article.title} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-10 mt-4 sm:mt-6">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 flex flex-col sm:gap-8 gap-4">
                        {/* Featured Image */}
                        <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg">
                            <Image
                                src={article.image}
                                alt={article.title}
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Author Meta */}
                        <div className="flex flex-wrap items-center justify-between gap-4 sm:py-6 py-4 border-b border-gray-100">
                            <div className="flex items-center sm:gap-4 gap-2">
                                <div className="relative sm:w-12 sm:h-12 w-10 h-10 rounded-full overflow-hidden bg-gray-100 border-2 border-white shadow-sm">
                                    <Image
                                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                                        alt="Author"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="font-medium text-black text-xs sm:text-base">Courtney Henry</p>
                                    <p className="text-gray-500 text-[10px] sm:text-xs">Edited by Sonia Wilkoszewska</p>
                                </div>
                            </div>
                            <div className="text-left sm:text-right">
                                <p className="text-black text-[10px] sm:text-xs font-normal">Published on 11 December, 2025</p>
                                <p className="text-gray-400 text-[10px] sm:text-xs">12-15 Mins read</p>
                            </div>
                        </div>

                        {/* Article Text Content */}
                        <article className="prose prose-lg max-w-none text-black sm:text-base text-sm text-justify leading-relaxed">
                            <p>
                                {article.excerpt}. Chromebooks have gained a reputation for being close to virus-proof. Unfortunately, close only counts in horseshoes — not cybersecurity.
                            </p>
                            <p>
                                While ChromeOS blocks most traditional viruses through built-in security features, malware can still slip through via browser extensions, phishing, and compromised apps.
                            </p>
                            <p>
                                This guide covers how Chromebooks get infected, the top Chromebook security threats, and how you can detect, remove, and prevent malware on ChromeOS.
                            </p>

                            <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 my-2">
                                <h3 className="text-base sm:text-xl font-semibold  text-black mb-4">Page Contents</h3>
                                <ul className="flex flex-col gap-3 list-none p-0 m-0">
                                    <li><Link href="#" className="text-purple-600 font-medium hover:underline">1. Can Chromebooks get viruses?</Link></li>
                                    <li><Link href="#" className="text-purple-600 font-medium hover:underline">2. Why ChromeOS is safer than Windows or macOS</Link></li>
                                    <li><Link href="#" className="text-purple-600 font-medium hover:underline">3. Chromebook security risks</Link></li>
                                    <li><Link href="#" className="text-purple-600 font-medium hover:underline">4. How to check for viruses on Chromebook</Link></li>
                                    <li><Link href="#" className="text-purple-600 font-medium hover:underline">5. FAQ</Link></li>
                                </ul>
                            </div>

                            <h2 className="text-xl sm:text-2xl font-medium text-black mt-2 sm:mt-16 mb-2 sm:mb-6">Can Chromebooks get viruses?</h2>
                            <p className="text-sm sm:text-base text-black mb-6">
                                Yes, Chromebooks can get infected with viruses or malware, though it happens far less often than on Windows or macOS computers.
                            </p>
                            <p className='text-sm sm:text-base text-black mb-6'>
                                Chromebooks run on ChromeOS, which is designed from the ground up to be resistant to traditional malware. They use web apps, not executable files (think .exe or .dmg), so the kind of viruses that spread through local software can't easily take hold.
                            </p>
                            <p className='text-sm sm:text-base text-black mb-6'>
                                While many Chromebooks can run Android apps from the Google Play Store, most extensions and web-based tools still come from the official Chrome Web Store, helping keep the platform secure.
                            </p>
                            <p className='text-sm sm:text-base text-black mb-6'>
                                However, Chromebooks aren't completely secure against other forms of malware. Threats such as trojans, spyware, adware, and ransomware can compromise your device. Security vulnerabilities, like a rogue browser extension or malicious app, are the most common culprits.
                            </p>
                        </article>
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-1 flex flex-col gap-6 sm:gap-4">
                        {/* Related Articles */}
                        <RelatedArticles articles={relatedArticles} />

                        {/* Social Share */}
                        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                            <h4 className="text-sm font-bold text-gray-500 mb-4 flex items-center gap-2">
                                <Icon icon="ph:share-network" className="w-4 h-4" />
                                Share on
                            </h4>
                            <div className="flex items-center gap-3">
                                <Link href="#" className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                                    <Icon icon="ri:facebook-fill" className="w-5 h-5" />
                                </Link>
                                <Link href="#" className="w-10 h-10 flex items-center justify-center bg-blue-500 text-white rounded-lg hover:opacity-90 transition-opacity">
                                    <Icon icon="ri:linkedin-fill" className="w-5 h-5" />
                                </Link>
                                <Link href="#" className="w-10 h-10 flex items-center justify-center bg-orange-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                                    <Icon icon="ri:reddit-fill" className="w-5 h-5" />
                                </Link>
                                <Link href="#" className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-lg hover:opacity-90 transition-opacity">
                                    <Icon icon="ri:twitter-x-fill" className="w-5 h-5" />
                                </Link>
                            </div>
                        </div>

                        {/* Privacy CTA Box */}
                        <SecurePrivacy />
                    </aside>
                </div>

                {/* Similar Articles Section */}
                <SimilarArticles articles={similarArticles} />
            </div>
        </main>
    )
}

export default BlogDetailsPage
