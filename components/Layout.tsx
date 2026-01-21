import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, X, Moon, Sun, User, Facebook, Twitter, Youtube } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Category } from '../types';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { toggleTheme, isDarkMode, searchArticles } = useData();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this might navigate to a search results page
    // For now, we will just log it or rely on the instant search dropdown logic if implemented
    setIsSearchOpen(false);
  };
  
  const searchResults = searchQuery ? searchArticles(searchQuery) : [];

  const categories = Object.values(Category);

  const date = new Date().toLocaleDateString('bn-BD', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen flex flex-col font-serif bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      
      {/* Top Bar */}
      <div className="bg-gray-100 dark:bg-gray-800 py-1 px-4 text-xs md:text-sm border-b dark:border-gray-700">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-400">{date}</span>
          <div className="flex items-center space-x-4">
            <Link to="/admin" className="hover:text-primary-600 flex items-center gap-1">
               <User size={14} /> লগইন
            </Link>
            <button onClick={toggleTheme} className="hover:text-primary-600">
              {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 shadow-sm border-b-2 border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            
            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo */}
            <Link to="/" className="text-4xl md:text-5xl font-bold text-black dark:text-white tracking-tighter">
              বরেন্দ্র<span className="text-primary-600">নিউজ</span>
            </Link>

            {/* Desktop Search Trigger */}
            <button onClick={() => setIsSearchOpen(true)}>
              <Search className="w-6 h-6 text-gray-600 dark:text-gray-300 hover:text-primary-600" />
            </button>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex justify-center mt-4 space-x-8 text-lg font-medium border-t dark:border-gray-700 pt-3">
            <Link to="/" className="hover:text-primary-600 transition-colors">প্রচ্ছদ</Link>
            {categories.map((cat) => (
              <Link 
                key={cat} 
                to={`/category/${cat}`}
                className="hover:text-primary-600 transition-colors"
              >
                {cat}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 md:hidden" onClick={() => setIsMenuOpen(false)}>
          <div className="absolute left-0 top-0 h-full w-3/4 bg-white dark:bg-gray-900 p-6 overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-bold">মেনু</span>
              <X className="w-6 h-6" onClick={() => setIsMenuOpen(false)} />
            </div>
            <div className="flex flex-col space-y-4 text-lg">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>প্রচ্ছদ</Link>
              {categories.map((cat) => (
                <Link 
                  key={cat} 
                  to={`/category/${cat}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="border-b dark:border-gray-700 pb-2"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-white dark:bg-gray-900 bg-opacity-95 flex flex-col pt-20 px-4">
          <div className="max-w-3xl mx-auto w-full relative">
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute -top-12 right-0 p-2 bg-gray-200 dark:bg-gray-700 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
            <input 
              type="text" 
              autoFocus
              placeholder="কী খুঁজছেন?" 
              className="w-full text-3xl border-b-2 border-gray-300 dark:border-gray-600 py-4 bg-transparent focus:outline-none focus:border-primary-600"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            
            {/* Instant Results */}
            {searchQuery && (
              <div className="mt-8 space-y-4">
                <h3 className="text-sm font-sans uppercase tracking-widest text-gray-500">ফলাফল</h3>
                {searchResults.length > 0 ? (
                  searchResults.map(article => (
                    <div 
                      key={article.id} 
                      onClick={() => {
                        navigate(`/article/${article.id}`);
                        setIsSearchOpen(false);
                      }}
                      className="cursor-pointer group"
                    >
                      <h4 className="text-xl font-medium group-hover:text-primary-600">{article.title}</h4>
                      <p className="text-sm text-gray-500 mt-1">{article.category} • {new Date(article.publishedAt).toLocaleDateString('bn-BD')}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">কোনো ফলাফল পাওয়া যায়নি</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">বরেন্দ্র<span className="text-primary-500">নিউজ</span></h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              সত্যের সন্ধানে সর্বদা। দেশের শীর্ষস্থানীয় অনলাইন নিউজ পোর্টাল। নির্ভীক সাংবাদিকতা এবং বস্তুনিষ্ঠ সংবাদ পরিবেশনই আমাদের অঙ্গীকার।
            </p>
            <div className="flex space-x-4 mt-6">
              <Facebook className="w-5 h-5 cursor-pointer hover:text-primary-500" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-primary-500" />
              <Youtube className="w-5 h-5 cursor-pointer hover:text-primary-500" />
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 border-b border-gray-700 pb-2 inline-block">বিভাগসমূহ</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              {categories.slice(0, 5).map(c => <li key={c}><Link to={`/category/${c}`} className="hover:text-primary-500">{c}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 border-b border-gray-700 pb-2 inline-block">লিঙ্কস</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-primary-500">আমাদের সম্পর্কে</a></li>
              <li><a href="#" className="hover:text-primary-500">গোপনীয়তা নীতি</a></li>
              <li><a href="#" className="hover:text-primary-500">বিজ্ঞাপন দিন</a></li>
              <li><a href="#" className="hover:text-primary-500">যোগাযোগ</a></li>
            </ul>
          </div>
          <div>
             <h4 className="font-bold mb-4 border-b border-gray-700 pb-2 inline-block">সাবস্ক্রাইব</h4>
             <p className="text-xs text-gray-400 mb-4">সবার আগে সংবাদ পেতে ইমেইল দিন।</p>
             <div className="flex">
                <input type="email" placeholder="ইমেইল" className="bg-gray-800 border-none text-white px-3 py-2 w-full text-sm focus:ring-1 focus:ring-primary-500" />
                <button className="bg-primary-600 px-4 py-2 text-sm font-bold hover:bg-primary-700">যুক্ত</button>
             </div>
          </div>
        </div>
        <div className="text-center text-gray-600 text-xs mt-12 pt-8 border-t border-gray-800">
          &copy; {new Date().getFullYear()} Borendro News. Design inspired by Prothom Alo.
        </div>
      </footer>
    </div>
  );
};