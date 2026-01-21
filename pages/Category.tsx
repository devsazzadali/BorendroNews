import React from 'react';
import { useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { NewsCard } from '../components/NewsComponents';

export const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const { getArticlesByCategory } = useData();
  const articles = getArticlesByCategory(category || 'all');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 border-b-2 border-primary-600 pb-2 inline-block">
         <h1 className="text-3xl font-bold">{category}</h1>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
           এই বিভাগে এখনো কোনো সংবাদ নেই।
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
           <div className="col-span-12 md:col-span-8">
              <div className="grid grid-cols-1 gap-8">
                 {articles.map(article => (
                    <NewsCard key={article.id} article={article} variant="horizontal" />
                 ))}
              </div>
           </div>
           
           {/* Simple Sidebar */}
           <div className="hidden md:block col-span-4 pl-8 border-l border-gray-100 dark:border-gray-800">
              <div className="sticky top-24">
                 <div className="w-full h-96 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 border border-dashed border-gray-300">
                    বিজ্ঞাপন
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};