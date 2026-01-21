import React from 'react';
import { useData } from '../context/DataContext';
import { NewsCard, SectionHeader, Ticker } from '../components/NewsComponents';
import { Category } from '../types';

export const HomePage: React.FC = () => {
  const { articles, getArticlesByCategory } = useData();
  
  const breakingNews = articles.filter(a => a.isBreaking).slice(0, 5);
  const heroArticle = articles[0];
  const subHeroArticles = articles.slice(1, 3);
  const nationalNews = getArticlesByCategory(Category.NATIONAL).slice(0, 4);
  const sportsNews = getArticlesByCategory(Category.SPORTS).slice(0, 3);
  const techNews = getArticlesByCategory(Category.TECH).slice(0, 3);
  const popularNews = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <div className="animate-fade-in">
      <Ticker items={breakingNews} />

      <div className="max-w-7xl mx-auto px-4 py-6">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Main Lead - 8 cols */}
          <div className="lg:col-span-8 h-96 lg:h-[500px]">
            {heroArticle && <NewsCard article={heroArticle} variant="hero" />}
          </div>
          
          {/* Sub Leads - 4 cols */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {subHeroArticles.map(article => (
              <div key={article.id} className="flex-1">
                 <NewsCard article={article} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Main Content */}
          <div className="lg:col-span-9">
            
            {/* National Section */}
            <section className="mb-12">
              <SectionHeader title={Category.NATIONAL} link={`/category/${Category.NATIONAL}`} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {nationalNews.map(article => (
                    <NewsCard key={article.id} article={article} variant="horizontal" />
                 ))}
              </div>
            </section>

             {/* Banner Ad Placement */}
             <div className="w-full h-32 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 mb-12 border border-dashed border-gray-300">
                বিজ্ঞাপন
             </div>

            {/* Sports & Tech Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
               <div>
                  <SectionHeader title={Category.SPORTS} link={`/category/${Category.SPORTS}`} />
                  <div className="flex flex-col gap-6">
                     {sportsNews.map(article => <NewsCard key={article.id} article={article} />)}
                  </div>
               </div>
               <div>
                  <SectionHeader title={Category.TECH} link={`/category/${Category.TECH}`} />
                  <div className="flex flex-col gap-6">
                     {techNews.map(article => <NewsCard key={article.id} article={article} />)}
                  </div>
               </div>
            </div>

          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3">
             <div className="bg-gray-50 dark:bg-gray-800 p-4 border border-gray-100 dark:border-gray-700 sticky top-24">
                <h3 className="text-xl font-bold mb-4 border-b pb-2 border-gray-200 dark:border-gray-600">জনপ্রিয়</h3>
                <div className="flex flex-col">
                   {popularNews.map((article, idx) => (
                      <div key={article.id} className="flex gap-3 mb-4 last:mb-0 border-b border-gray-200 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
                         <span className="text-4xl font-bold text-gray-200 dark:text-gray-700 -mt-2">{idx + 1}</span>
                         <NewsCard article={article} variant="compact" />
                      </div>
                   ))}
                </div>
             </div>

             {/* Sidebar Ad */}
             <div className="w-full h-[600px] bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 mt-8 border border-dashed border-gray-300">
                বিজ্ঞাপন
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};