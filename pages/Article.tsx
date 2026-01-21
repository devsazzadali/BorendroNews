import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Clock, User, Share2, Sparkles, Bookmark, MessageSquare } from 'lucide-react';
import { summarizeArticle } from '../services/geminiService';
import { NewsCard } from '../components/NewsComponents';

const FALLBACK_IMAGE = "https://placehold.co/800x450/e2e8f0/64748b?text=News";

export const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { articles, getArticlesByCategory } = useData();
  const [summary, setSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  
  const article = articles.find(a => a.id === id);

  useEffect(() => {
    // Reset summary when article changes
    setSummary(null);
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) return <div className="text-center py-20">সংবাদটি পাওয়া যায়নি</div>;

  const relatedNews = getArticlesByCategory(article.category)
    .filter(a => a.id !== article.id)
    .slice(0, 3);

  const handleSummarize = async () => {
    setLoadingSummary(true);
    const result = await summarizeArticle(article.content);
    setSummary(result);
    setLoadingSummary(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="text-sm font-sans text-gray-500 mb-4">
        <Link to="/" className="hover:text-primary-600">প্রচ্ছদ</Link> / 
        <Link to={`/category/${article.category}`} className="hover:text-primary-600 mx-1">{article.category}</Link>
      </div>

      {/* Headline */}
      <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6 text-gray-900 dark:text-gray-100">
        {article.title}
      </h1>

      {/* Meta Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-t border-b border-gray-200 dark:border-gray-700 py-4 mb-8">
        <div className="flex items-center gap-4 text-sm font-sans text-gray-600 dark:text-gray-400 mb-4 md:mb-0">
          <div className="flex items-center gap-1">
             <User size={16} /> <span className="font-semibold text-primary-600">{article.author}</span>
          </div>
          <div className="flex items-center gap-1">
             <Clock size={16} /> {new Date(article.publishedAt).toLocaleString('bn-BD')}
          </div>
        </div>
        <div className="flex gap-2">
           <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"><Share2 size={20} /></button>
           <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"><Bookmark size={20} /></button>
        </div>
      </div>

      {/* Feature Image */}
      <div className="mb-8 rounded-sm overflow-hidden shadow-sm">
        <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full max-h-[500px] object-cover" 
            onError={(e) => e.currentTarget.src = FALLBACK_IMAGE}
        />
        <p className="text-xs text-gray-500 mt-2 text-right p-1 bg-gray-50 dark:bg-gray-800">ছবি: প্রতিকী</p>
      </div>

      {/* AI Summary Section */}
      <div className="bg-primary-50 dark:bg-gray-800 border-l-4 border-primary-500 p-6 mb-8 rounded-r-lg">
        <div className="flex justify-between items-center mb-3">
           <h3 className="flex items-center gap-2 font-bold text-lg text-primary-700 dark:text-primary-400">
             <Sparkles size={20} /> AI সারসংক্ষেপ
           </h3>
           {!summary && !loadingSummary && (
             <button 
               onClick={handleSummarize}
               className="text-xs bg-white dark:bg-gray-700 shadow-sm px-3 py-1 rounded-full hover:shadow-md transition-shadow"
             >
               তৈরি করুন
             </button>
           )}
        </div>
        
        {loadingSummary && (
           <div className="animate-pulse space-y-2">
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
           </div>
        )}

        {summary && (
          <div className="text-gray-700 dark:text-gray-300 whitespace-pre-line font-sans leading-relaxed">
            {summary}
          </div>
        )}

        {!summary && !loadingSummary && (
           <p className="text-sm text-gray-500">পুরো খবর পড়ার সময় নেই? এক ক্লিকে সারসংক্ষেপ জেনে নিন।</p>
        )}
      </div>

      {/* Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none mb-12 font-serif text-gray-800 dark:text-gray-300 leading-loose">
        <p className="text-xl font-semibold mb-4 text-gray-600 dark:text-gray-400">{article.excerpt}</p>
        {article.content.split('\n').map((para, idx) => (
          <p key={idx} className="mb-4">{para}</p>
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-12">
        {article.tags.map(tag => (
          <span key={tag} className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-3 py-1 text-sm rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer transition-colors">
            #{tag}
          </span>
        ))}
      </div>

      {/* Related News */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
        <h3 className="text-2xl font-bold mb-6">আরও পড়ুন</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedNews.map(rel => (
            <NewsCard key={rel.id} article={rel} />
          ))}
        </div>
      </div>
    </div>
  );
};