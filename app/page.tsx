"use client";

import { useState } from "react";
import { Search, CheckCircle2 } from "lucide-react";
import { Toaster, toast } from "sonner";
import { gitmojis } from "../lib/gitmojis";

export default function Home() {
  const [search, setSearch] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredEmojis = gitmojis.filter((g) => {
    const s = search.toLowerCase();
    return (
      g.name.toLowerCase().includes(s) ||
      g.description.toLowerCase().includes(s) ||
      g.code.toLowerCase().includes(s)
    );
  });

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast(`Copied ${code}`, {
      style: { background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', borderRadius: '100px', padding: '12px 24px' } // Soft green pill
    });
    
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-16 font-quicksand min-h-screen pb-24">
      <Toaster position="top-center" />
      
      {/* Soft Hero Section */}
      <section className="text-center pt-24 pb-8 space-y-6">
        <h1 className="text-5xl sm:text-7xl font-light text-gray-800 dark:text-gray-100 tracking-tight">
          Find your center.
        </h1>
        <p className="text-xl sm:text-2xl text-gray-400 dark:text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
          Mindful emojis for beautifully organized commit histories.
        </p>
      </section>

      {/* Gentle Search Bar */}
      <section className="w-full max-w-2xl mx-auto px-4 z-10 transition-all duration-500">
        <div className="relative group hover:zen-shadow transition-shadow rounded-[2rem] bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 overflow-hidden focus-within:ring-2 focus-within:ring-green-100 dark:focus-within:ring-green-900/30">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-gray-300 dark:text-gray-600 transition-colors">
            <Search size={22} strokeWidth={1.5} />
          </div>
          <input
            type="text"
            className="w-full pl-16 pr-6 py-5 bg-transparent text-gray-700 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 outline-none text-lg font-medium transition-all"
            placeholder="seek clarity..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* Emoji Cards */}
      <section className="px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8">
          {filteredEmojis.map((g) => (
            <div
              key={g.code}
              className="group relative flex flex-col items-center bg-white dark:bg-gray-800 rounded-[2rem] p-8 cursor-pointer border border-gray-100 dark:border-gray-700/50 transition-all duration-500 hover:-translate-y-2 hover:zen-shadow overflow-hidden"
              onClick={() => handleCopy(g.code)}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-radial from-gray-50 dark:from-gray-700/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <span className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-700 ease-out z-10 drop-shadow-sm">
                {g.emoji}
              </span>
              
              <span className="font-sans font-medium text-sm text-gray-600 dark:text-gray-300 mb-3 z-10 tracking-wider">
                {g.code}
              </span>
              
              <span className="text-xs text-gray-400 dark:text-gray-500 text-center font-light leading-relaxed z-10">
                {g.description}
              </span>

              {/* Copied Overlay */}
              <div 
                className={`absolute inset-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center transition-opacity duration-500 ease-in-out ${copiedCode === g.code ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              >
                <div className="w-16 h-16 rounded-full bg-green-50 dark:bg-green-900/20 flex flex-col items-center justify-center text-green-500 dark:text-green-400">
                  <CheckCircle2 size={32} strokeWidth={1.5} />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredEmojis.length === 0 && (
          <div className="text-center py-32 text-gray-400 dark:text-gray-600 flex flex-col items-center transition-opacity duration-500">
            <span className="text-6xl mb-8 opacity-50">🍃</span>
            <p className="text-2xl font-light mb-8 max-w-md mx-auto leading-relaxed">
              The feeling you seek cannot be found in these words.
            </p>
            <button 
              onClick={() => setSearch("")}
              className="px-8 py-3 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-medium tracking-wide transition-all"
            >
              Breathe and try again
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
