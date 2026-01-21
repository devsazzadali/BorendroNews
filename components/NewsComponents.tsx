import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Share2 } from 'lucide-react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  variant?: 'horizontal' | 'vertical' | 'hero' | 'compact';
}

const FALLBACK_IMAGE = "https://placehold.co/800x450/e2e8f0/64748b?text=News";

const ImageWithFallback: React.FC<{ src: string; alt: string; className: string }> = ({ src, alt, className }) => {
  const [imgSrc, setImgSrc] = React.useState(src);

  return (
    <img 
      src={imgSrc} 
      alt={alt} 
      className={className} 
      onError={() => setImgSrc(FALLBACK_IMAGE)}
    />
  );
};

export const NewsCard: React.FC<ArticleCardProps> = ({ article, variant = 'vertical' }) => {
  const timeAgo = (date: string) => {
    const minutes = Math.floor((new Date().getTime() - new Date(date).getTime()) / 60000);
    if (minutes < 60) return `${minutes} মিনিট আগে`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} ঘণ্টা আগে`;
    return new Date(date).toLocaleDateString('bn-BD');
  };

  if (variant === 'hero') {
    return (
      <Link to={`/article/${article.id}`} className="group block relative h-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        <ImageWithFallback 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
          <span className="bg-primary-600 text-white text-xs px-2 py-1 mb-2 inline-block font-sans">{article.category}</span>
          <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-2 group-hover:underline decoration-primary-500 decoration-2 underline-offset-4">
            {article.title}
          </h2>
          <p className="text-gray-200 line-clamp-2 text-sm md:text-base hidden md:block">{article.excerpt}</p>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link to={`/article/${article.id}`} className="group flex flex-row gap-4 mb-6 border-b border-gray-100 dark:border-gray-800 pb-6 last:border-0">
        <div className="flex-1">
          <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-600 leading-snug">
            {article.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-2 leading-relaxed font-sans">
            {article.excerpt}
          </p>
          <div className="flex items-center text-xs text-gray-400 font-sans">
             <Clock size={12} className="mr-1" /> {timeAgo(article.publishedAt)}
          </div>
        </div>
        <div className="w-32 md:w-48 h-24 md:h-32 flex-shrink-0 overflow-hidden rounded-sm">
          <ImageWithFallback src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
     return (
      <Link to={`/article/${article.id}`} className="group block mb-4 border-b border-gray-100 dark:border-gray-800 pb-3 last:border-0">
         <h4 className="text-base font-semibold text-gray-800 dark:text-gray-200 group-hover:text-primary-600 leading-snug mb-1">
            {article.title}
         </h4>
         <span className="text-xs text-gray-400 font-sans">{timeAgo(article.publishedAt)}</span>
      </Link>
     );
  }

  // Default Vertical
  return (
    <Link to={`/article/${article.id}`} className="group block h-full flex flex-col">
      <div className="overflow-hidden mb-3 aspect-video relative">
        <ImageWithFallback src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        {article.category && <span className="absolute bottom-2 left-2 bg-white/90 text-black text-[10px] px-2 py-0.5 font-sans font-bold shadow-sm">{article.category}</span>}
      </div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-600 leading-tight">
        {article.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 leading-relaxed flex-grow font-sans">
        {article.excerpt}
      </p>
      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400 font-sans flex items-center">
         <Clock size={12} className="mr-1" /> {timeAgo(article.publishedAt)}
      </div>
    </Link>
  );
};

export const SectionHeader: React.FC<{ title: string; link?: string }> = ({ title, link }) => (
  <div className="flex justify-between items-center mb-6 border-b-2 border-gray-200 dark:border-gray-700 pb-2">
    <h2 className="text-2xl font-bold text-primary-600 relative">
      <span className="border-b-2 border-primary-600 absolute -bottom-2.5 pb-2 left-0">{title}</span>
      {title}
    </h2>
    {link && <Link to={link} className="text-sm font-sans text-gray-500 hover:text-primary-600">আরও দেখুন &rarr;</Link>}
  </div>
);

export const Ticker: React.FC<{ items: Article[] }> = ({ items }) => {
  if (items.length === 0) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-2 flex items-center overflow-hidden">
      <div className="px-4 bg-primary-600 text-white text-xs font-bold py-1 ml-4 whitespace-nowrap z-10">
        ব্রেকিং
      </div>
      <div className="flex-1 overflow-hidden relative h-6">
        <div className="animate-marquee whitespace-nowrap absolute top-0 flex items-center h-full">
          {items.map(item => (
            <Link key={item.id} to={`/article/${item.id}`} className="mr-12 text-sm font-medium hover:text-primary-600 text-gray-800 dark:text-gray-200 flex items-center">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};