import React from 'react';
import { StoryResponse } from '../types';

interface StoryCardProps {
  data: StoryResponse;
  imageUrl: string | null;
}

export const StoryCard: React.FC<StoryCardProps> = ({ data, imageUrl }) => {
  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-100 my-8 animate-fade-in-up">
      {/* Image Section */}
      <div className="relative w-full aspect-video bg-stone-100 flex items-center justify-center overflow-hidden group">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={data.homophone}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center text-stone-400 animate-pulse">
            <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm font-medium">正在显影...</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent opacity-60"></div>
      </div>

      {/* Content Section */}
      <div className="p-8 md:p-12 relative">
        <div className="absolute -top-10 right-8 md:right-12 w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white transform rotate-12">
           <span className="font-serif text-3xl font-bold">♥</span>
        </div>

        {/* The Story */}
        <div className="space-y-4 mb-10 text-center">
          {data.storyLines.map((line, index) => (
            <p key={index} className="text-lg md:text-xl text-stone-600 font-serif leading-relaxed">
              {line}
            </p>
          ))}
        </div>

        {/* The Reveal */}
        <div className="text-center mb-12">
          <div className="inline-block relative">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-wide mb-2">
              {data.homophone}
            </h2>
            <div className="h-2 w-full bg-rose-200/50 absolute bottom-1 -z-10 rounded-full transform -rotate-1"></div>
          </div>
        </div>

        {/* The Word Definition */}
        <div className="border-t border-stone-100 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between bg-stone-50 rounded-xl p-6 border border-stone-200/60">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h3 className="text-3xl font-bold text-rose-600 mb-1">{data.wordInfo.word}</h3>
              <p className="text-stone-400 font-mono text-sm">{data.wordInfo.pronunciation}</p>
            </div>
            
            <div className="hidden md:block h-10 w-px bg-stone-300 mx-6"></div>
            
            <div className="text-center md:text-right">
              <div className="inline-block px-2 py-1 bg-stone-200 rounded text-xs text-stone-600 font-bold uppercase tracking-wider mb-1">
                {data.wordInfo.partOfSpeech}
              </div>
              <p className="text-xl text-stone-800 font-medium">{data.wordInfo.meaning}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
