import React, { useState } from 'react';

interface HeroProps {
  onSearch: (word: string) => void;
  isLoading: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSearch(input.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center py-12 px-4 sm:px-6">
      <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-2 tracking-tight">
        一单词一故事 <span className="text-rose-600 italic text-2xl md:text-3xl font-light">Español</span>
      </h1>
      <p className="text-stone-500 mb-8 max-w-lg mx-auto leading-relaxed">
        输入你想记的西班牙语单词，Ophelia 帮你生成一个专属的爱情记忆小剧场。
      </p>

      <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="例如: cansado"
          className="w-full px-6 py-4 text-lg rounded-full border-2 border-stone-200 bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-100 outline-none transition-all shadow-sm text-stone-700 placeholder:text-stone-300"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="absolute right-2 top-2 bottom-2 bg-stone-900 hover:bg-rose-600 text-white px-6 rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[80px]"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            '记忆'
          )}
        </button>
      </form>
    </div>
  );
};
