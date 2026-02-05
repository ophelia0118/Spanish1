import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { StoryCard } from './components/StoryCard';
import { generateStoryContent, generateStoryImage } from './services/geminiService';
import { StoryState } from './types';

function App() {
  const [state, setState] = useState<StoryState>({
    data: null,
    imageUrl: null,
    isLoading: false,
    error: null,
  });

  const handleSearch = async (word: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null, data: null, imageUrl: null }));

    try {
      // 1. Generate Content
      const storyData = await generateStoryContent(word);
      
      // Update state with text content first so user sees it immediately
      setState(prev => ({
        ...prev,
        data: storyData,
      }));

      // 2. Generate Image (Parallel-ish: we don't block the UI rendering the text)
      try {
        const image = await generateStoryImage(storyData.imagePrompt);
        setState(prev => ({
          ...prev,
          isLoading: false,
          imageUrl: image
        }));
      } catch (imgErr) {
        console.error("Image generation failed", imgErr);
        // Fallback image if generation fails
        setState(prev => ({
          ...prev,
          isLoading: false,
          imageUrl: "https://picsum.photos/800/450?grayscale"
        }));
      }

    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: "灵感枯竭了... 请检查一下单词是否正确，或者稍后再试。"
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Navigation / Header */}
        <nav className="flex justify-between items-center mb-12 py-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-rose-600 rounded-lg flex items-center justify-center text-white font-bold font-serif">
              Es
            </div>
            <span className="font-semibold text-stone-800">Vocabulario</span>
          </div>
          <a href="#" className="text-sm text-stone-400 hover:text-stone-600">
            About Ophelia
          </a>
        </nav>

        {/* Main Content */}
        <main className="flex flex-col items-center">
          <Hero onSearch={handleSearch} isLoading={state.isLoading} />

          {state.error && (
            <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-lg border border-red-100 max-w-md text-center">
              {state.error}
            </div>
          )}

          {state.data && (
            <StoryCard data={state.data} imageUrl={state.imageUrl} />
          )}
          
          {/* Empty State / Placeholder */}
          {!state.data && !state.isLoading && !state.error && (
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-40">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-40 bg-stone-200 rounded-xl animate-pulse"></div>
              ))}
            </div>
          )}
        </main>

        <footer className="mt-20 text-center text-stone-400 text-sm py-8 border-t border-stone-200/50">
          <p>© {new Date().getFullYear()} One Word One Story. Powered by Gemini.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
