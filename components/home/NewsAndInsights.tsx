"use client"
import React from 'react';
import Image from 'next/image';
import Heading from '@/components/global/Heading';
import Button from '@/components/global/Button';
import Link from 'next/link';
import { TOP_ARTICLES } from '@/lib/constants';

export default function NewsInsights({ title, description }: { title?: string, description?: string }) {
  const blogs = TOP_ARTICLES.slice(0, 3);

  return (
    <section className="px-4 bg-white overflow-hidden">
      <div className="w-full max-w-350 mx-auto">

        {/* Header */}
        <div
          className="flex items-start justify-between gap-6 mb-8 lg:mb-10 flex-wrap"
        >
          <Heading
            sectionTitle={title || "News & Insights"}
            titleHighlights={[1]}
            description={description || "One account protects all your devices — unlimited privacy, anywhere you go. One account protects all your devices unlimited."}
            descHighlights={[7]}
          />

          <div className="flex items-center">
            <Button
              variant="none"
              size="lg"
              className=" items-center gap-2 border rounded-sm px-2"
              icon='mdi:arrow-top-right'
              href="/news-and-insights"
            >
              Read All Blogs
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {blogs.map((blog, index) => (
            <div
              key={index}
            >
              <Link
                href={`/news-and-insights/${blog.slug}`}
                className="flex flex-col group cursor-pointer"
              >
                {/* Image */}
                <div className="relative rounded-xl overflow-hidden aspect-[1.2/1] bg-gray-100">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105 duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                  />
                </div>

                {/* Date */}
                <div className="flex items-center gap-2 mt-5">
                  <p className="text-gray-400 text-sm">
                    {blog.date}
                  </p>
                </div>

                {/* Text */}
                <p className="mt-2 text-black leading-relaxed text-base lg:text-lg line-clamp-2" >
                  {blog.title.split("privacy").map((part, idx, arr) =>
                    idx < arr.length - 1 ? (
                      <React.Fragment key={idx}>
                        {part}
                        <span className="text-[#B359FF] text-sm sm:text-lg font-medium">privacy</span>
                      </React.Fragment>
                    ) : (
                      part
                    )
                  )}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
