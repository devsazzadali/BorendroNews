import React, { createContext, useContext, useState, useEffect } from 'react';
import { Article, Category } from '../types';

interface DataContextType {
  articles: Article[];
  addArticle: (article: Article) => void;
  deleteArticle: (id: string) => void;
  searchArticles: (query: string) => Article[];
  getArticlesByCategory: (category: string) => Article[];
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock Data Seeding
const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'পদ্মা সেতু দিয়ে নতুন রেল সংযোগ: অর্থনীতিতে নতুন দিগন্ত',
    excerpt: 'আজ আনুষ্ঠানিকভাবে উদ্বোধন হলো ঢাকা-যশোর রেল সংযোগ। এর ফলে দক্ষিণবঙ্গের সাথে যোগাযোগ ব্যবস্থায় আমূল পরিবর্তন আসবে।',
    content: 'পদ্মা সেতু রেল সংযোগ প্রকল্পের আওতায় ঢাকা থেকে যশোর পর্যন্ত ১৭২ কিলোমিটার নতুন রেলপথ নির্মাণ করা হয়েছে। এই প্রকল্প সম্পন্ন হওয়ায় ঢাকা থেকে যশোর যেতে সময় লাগবে মাত্র ৩ ঘণ্টা। প্রধানমন্ত্রী আজ সকালে এই প্রকল্পের উদ্বোধন করেন। উদ্বোধনী অনুষ্ঠানে তিনি বলেন, এটি বাংলাদেশের অর্থনীতির জন্য একটি মাইলফলক। স্থানীয় ব্যবসায়ীরা আশা করছেন এর ফলে পণ্য পরিবহনে গতি আসবে এবং খরচ কমবে। রেলমন্ত্রী জানান, প্রতিদিন ২০টি ট্রেন এই রুটে চলাচল করবে।',
    category: Category.NATIONAL,
    author: 'নিজস্ব প্রতিবেদক',
    publishedAt: new Date().toISOString(),
    imageUrl: 'https://picsum.photos/seed/padma/800/450',
    isBreaking: true,
    views: 12050,
    tags: ['উন্নয়ন', 'রেলপথ', 'পদ্মা সেতু']
  },
  {
    id: '2',
    title: 'বিশ্বকাপ ক্রিকেট: বাংলাদেশের নাটকীয় জয়',
    excerpt: 'শেষ ওভারে প্রয়োজন ছিল ১০ রান, দুর্দান্ত ব্যাটিংয়ে জয় ছিনিয়ে নিল টাইগাররা।',
    content: 'গতকাল রাতে অনুষ্ঠিত শ্বাসরুদ্ধকর ম্যাচে শ্রীলঙ্কাকে ২ উইকেটে হারিয়েছে বাংলাদেশ। টস জিতে প্রথমে ফিল্ডিং করার সিদ্ধান্ত নেন অধিনায়ক। শ্রীলঙ্কা নির্ধারিত ৫০ ওভারে ২৮০ রান সংগ্রহ করে। জবাবে ব্যাট করতে নেমে শুরুতেই বিপদে পড়ে বাংলাদেশ। তবে মিডল অর্ডারের দৃঢ়তায় খেলায় ফেরে দল। শেষ ওভারে ১০ রানের প্রয়োজনে দুর্দান্ত ছক্কা মেরে দলকে জয়ের বন্দরে পৌঁছে দেন তরুণ অলরাউন্ডার। ম্যাচ সেরা নির্বাচিত হয়েছেন তিনি।',
    category: Category.SPORTS,
    author: 'ক্রীড়া ডেস্ক',
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    imageUrl: 'https://picsum.photos/seed/cricket/800/450',
    views: 8500,
    tags: ['ক্রিকেট', 'বিশ্বকাপ', 'বাংলাদেশ']
  },
  {
    id: '3',
    title: 'প্রযুক্তির নতুন বিস্ময়: কৃত্রিম বুদ্ধিমত্তা ও আগামীর পৃথিবী',
    excerpt: 'এআই কীভাবে আমাদের দৈনন্দিন জীবন বদলে দিচ্ছে তা নিয়ে বিশেষ প্রতিবেদন।',
    content: 'কৃত্রিম বুদ্ধিমত্তা বা এআই এখন আর কল্পবিজ্ঞানের বিষয় নয়। চিকিৎসা থেকে শুরু করে শিক্ষা, সব ক্ষেত্রেই এর ব্যবহার বাড়ছে। বিশেষজ্ঞরা বলছেন, আগামী ১০ বছরে এআই মানুষের কাজের ধরন সম্পূর্ণ বদলে দেবে। তবে এর অপব্যবহার নিয়েও সতর্কতা জারি করেছেন বিজ্ঞানীরা। বিশেষ করে ডিপফেক এবং ভুয়া সংবাদ ছড়ানোর ক্ষেত্রে এআই-এর ভূমিকা নিয়ে উদ্বেগ রয়েছে। গুগল এবং ওপেনএআই-এর মতো কোম্পানিগুলো এ বিষয়ে কাজ করছে।',
    category: Category.TECH,
    author: 'টেক রিপোর্টার',
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    imageUrl: 'https://picsum.photos/seed/techai/800/450',
    views: 5200,
    tags: ['AI', 'প্রযুক্তি', 'ভবিষ্যৎ']
  },
  {
    id: '4',
    title: 'জলবায়ু পরিবর্তন: উপকূলীয় অঞ্চলের সংকট',
    excerpt: 'লবণাক্ততা বৃদ্ধির ফলে কৃষি জমি হুমকির মুখে।',
    content: 'বাংলাদেশের উপকূলীয় অঞ্চলে জলবায়ু পরিবর্তনের প্রভাব এখন দৃশ্যমান। সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধির ফলে লবণাক্ত পানি লোকালয়ে প্রবেশ করছে। এতে কৃষি জমি চাষাবাদের অনুপযুক্ত হয়ে পড়ছে। সাতক্ষীরা ও খুলনার কৃষকরা জানান, তারা এখন ধানের বদলে চিংড়ি চাষে ঝুঁকছেন। পরিবেশবিদরা বলছেন, এখনই কার্যকর পদক্ষেপ না নিলে ভবিষ্যতে এই সংকট আরও তীব্র হবে।',
    category: Category.NATIONAL,
    author: 'পরিবেশ প্রতিবেদক',
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    imageUrl: 'https://picsum.photos/seed/climate/800/450',
    views: 3100,
    tags: ['জলবায়ু', 'পরিবেশ', 'সাতক্ষীরা']
  },
  {
    id: '5',
    title: 'চলচ্চিত্র উৎসব শুরু: বিশ্বমানের সিনেমার সমাহার',
    excerpt: 'রাজধানীতে শুরু হলো আন্তর্জাতিক চলচ্চিত্র উৎসব, অংশ নিচ্ছে ৪০টি দেশ।',
    content: 'জাতীয় জাদুঘর মিলনায়তনে আজ থেকে শুরু হয়েছে ২০তম আন্তর্জাতিক চলচ্চিত্র উৎসব। এবারের উৎসবে ৪০টি দেশের ১৫০টি চলচ্চিত্র প্রদর্শিত হবে। উৎসবের স্লোগান "নান্দনিক চলচ্চিত্র, মননশীল দর্শক"। উদ্বোধনী প্রদর্শনীতে দেখানো হয় ইরানের বিখ্যাত পরিচালকের সিনেমা। উৎসব চলবে আগামী সাত দিন।',
    category: Category.ENTERTAINMENT,
    author: 'বিনোদন ডেস্ক',
    publishedAt: new Date(Date.now() - 120000).toISOString(),
    imageUrl: 'https://picsum.photos/seed/movie/800/450',
    views: 4500,
    tags: ['সিনেমা', 'উৎসব', 'সংস্কৃতি']
  }
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem('articles');
    return saved ? JSON.parse(saved) : MOCK_ARTICLES;
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
     return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('articles', JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const addArticle = (article: Article) => {
    setArticles(prev => [article, ...prev]);
  };

  const deleteArticle = (id: string) => {
    setArticles(prev => prev.filter(a => a.id !== id));
  };

  const searchArticles = (query: string) => {
    if (!query) return [];
    return articles.filter(a => 
      a.title.includes(query) || 
      a.content.includes(query) ||
      a.category.includes(query)
    );
  };

  const getArticlesByCategory = (category: string) => {
    if (category === 'all') return articles;
    return articles.filter(a => a.category === category);
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <DataContext.Provider value={{
      articles,
      addArticle,
      deleteArticle,
      searchArticles,
      getArticlesByCategory,
      toggleTheme,
      isDarkMode
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
};