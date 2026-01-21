import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Category, Article } from '../types';
import { generateHeadline, generateImage } from '../services/geminiService';
import { Image as ImageIcon, Sparkles } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { addArticle } = useData();
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: Category.NATIONAL,
    author: 'নিজস্ব প্রতিবেদক',
    imageUrl: 'https://picsum.photos/seed/new/800/450',
    tags: ''
  });
  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);

  // Auto-update placeholder image based on title if URL is pointing to a seed
  useEffect(() => {
    if (formData.imageUrl.includes('picsum.photos/seed/')) {
       const seed = formData.title ? encodeURIComponent(formData.title.substring(0, 20)) : 'new';
       setFormData(prev => ({ ...prev, imageUrl: `https://picsum.photos/seed/${seed}/800/450` }));
    }
  }, [formData.title]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle: Article = {
      id: Date.now().toString(),
      ...formData,
      publishedAt: new Date().toISOString(),
      views: 0,
      tags: formData.tags.split(',').map(t => t.trim()),
      isBreaking: false // simple default
    };
    addArticle(newArticle);
    alert('সংবাদ প্রকাশিত হয়েছে!');
    setFormData({ 
        title: '', 
        excerpt: '', 
        content: '', 
        category: Category.NATIONAL, 
        author: 'নিজস্ব প্রতিবেদক',
        imageUrl: 'https://picsum.photos/seed/new/800/450',
        tags: ''
    });
  };

  const handleAIHeadline = async () => {
    if (!formData.content) return alert("দয়া করে কিছু বিষয়বস্তু লিখুন");
    setLoadingAI(true);
    const headline = await generateHeadline(formData.content.substring(0, 100));
    setFormData(prev => ({ ...prev, title: headline }));
    setLoadingAI(false);
  };

  const handleAIImage = async () => {
    if (!formData.title && !formData.excerpt) return alert("শিরোনাম বা সারাংশ লিখুন");
    setLoadingImage(true);
    const prompt = formData.title || formData.excerpt;
    const base64Image = await generateImage(prompt);
    if (base64Image) {
        setFormData(prev => ({ ...prev, imageUrl: base64Image }));
    } else {
        alert("ছবি তৈরি করা সম্ভব হয়নি। দয়া করে আবার চেষ্টা করুন।");
    }
    setLoadingImage(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6 border-b pb-4 dark:border-gray-700">নতুন সংবাদ প্রকাশ করুন</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2">শিরোনাম</label>
            <div className="flex gap-2">
               <input 
                  type="text" 
                  required
                  className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
               />
               <button 
                  type="button" 
                  onClick={handleAIHeadline}
                  disabled={loadingAI}
                  className="bg-purple-600 text-white px-3 py-2 rounded text-sm hover:bg-purple-700 whitespace-nowrap flex items-center gap-1"
               >
                  <Sparkles size={14} /> {loadingAI ? '...' : 'AI শিরোনাম'}
               </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-sm font-bold mb-2">বিভাগ</label>
               <select 
                  className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value as Category})}
               >
                  {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
               </select>
             </div>
             <div>
                <label className="block text-sm font-bold mb-2">প্রতিবেদক</label>
                <input 
                  type="text" 
                  className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
                  value={formData.author}
                  onChange={e => setFormData({...formData, author: e.target.value})}
               />
             </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">সারাংশ (Excerpt)</label>
            <textarea 
               required
               rows={2}
               className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
               value={formData.excerpt}
               onChange={e => setFormData({...formData, excerpt: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">বিস্তারিত সংবাদ</label>
            <textarea 
               required
               rows={8}
               className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
               value={formData.content}
               onChange={e => setFormData({...formData, content: e.target.value})}
            />
          </div>

          <div>
             <label className="block text-sm font-bold mb-2">ছবি</label>
             <div className="flex gap-2 items-start">
                <div className="flex-1">
                    <input 
                        type="text" 
                        className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600 mb-2"
                        value={formData.imageUrl}
                        onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                    />
                    {formData.imageUrl && (
                        <div className="relative aspect-video w-full rounded overflow-hidden border border-gray-200 dark:border-gray-700">
                            <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                    )}
                </div>
                <button 
                  type="button" 
                  onClick={handleAIImage}
                  disabled={loadingImage}
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 whitespace-nowrap flex items-center gap-1"
                >
                   <ImageIcon size={16} /> {loadingImage ? 'তৈরি হচ্ছে...' : 'AI ছবি'}
                </button>
             </div>
          </div>

          <div>
             <label className="block text-sm font-bold mb-2">ট্যাগ (কমা দিয়ে আলাদা করুন)</label>
             <input 
               type="text" 
               placeholder="রাজনীতি, ঢাকা, নির্বাচন"
               className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
               value={formData.tags}
               onChange={e => setFormData({...formData, tags: e.target.value})}
            />
          </div>

          <button type="submit" className="w-full bg-primary-600 text-white font-bold py-3 rounded hover:bg-primary-700 transition-colors">
             প্রকাশ করুন
          </button>
        </form>
      </div>
    </div>
  );
};