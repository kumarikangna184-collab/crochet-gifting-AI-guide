import React, { useState } from 'react';
import { Sparkles, Heart, User, ClipboardList, Moon, Sun, Search, Mic, MicOff } from 'lucide-react';

interface HeaderProps {
  onTabChange: (tab: string) => void;
  activeTab: string;
  wishlistCount: number;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onSearch: (term: string) => void;
}

export default function Header({
  onTabChange,
  activeTab,
  wishlistCount,
  onOpenAccount,
  onOpenAdmin,
  isDarkMode,
  onToggleDarkMode,
  onSearch
}: HeaderProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchTerm(val);
    onSearch(val);
  };

  const startVoiceListen = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setVoiceText('Listening for crochet items...');

    // Simulate smart voice search transcription
    const voicePhases = [
      'romantic crochet gifts',
      'cute dinosaur plushie',
      'anniversary bouquet',
      'soft lavender tulip bouquet'
    ];

    setTimeout(() => {
      const phrase = voicePhases[Math.floor(Math.random() * voicePhases.length)];
      setVoiceText(`"Searching for: ${phrase}"`);
      setTimeout(() => {
        setSearchTerm(phrase);
        onSearch(phrase);
        setIsListening(false);
      }, 1200);
    }, 1800);
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-pink-100/50 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => onTabChange('home')}
            className="flex items-center space-x-2.5 cursor-pointer group"
            id="brand-logo"
          >
            <div className="relative flex items-center justify-center w-11 h-11 bg-pink-100 rounded-full group-hover:scale-105 transition-transform duration-300">
              <span className="text-2xl">🧶</span>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-200 rounded-full text-[10px] flex items-center justify-center animate-bounce">
                ✨
              </div>
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-zinc-800 tracking-tight leading-4">
                Soothe Yarn
              </h1>
              <p className="text-[10px] text-pink-400 font-medium tracking-wide">
                CROCHET GIFTING AI GUIDE
              </p>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search amigurumi, bouquet styles, yarns..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full bg-zinc-50 border border-zinc-200/70 rounded-full pl-10 pr-12 py-2 text-sm text-zinc-800 focus:outline-none focus:border-pink-300 focus:bg-white transition-all placeholder:text-zinc-400"
              />
              <button 
                onClick={startVoiceListen}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-pink-500 transition-colors p-1"
                title="Voice Search Assistant"
              >
                {isListening ? (
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                    <Mic className="relative inline-flex w-3.5 h-3.5 text-pink-500" />
                  </span>
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Voice simulation drawer inside header */}
            {isListening && (
              <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-white/95 rounded-2xl border border-pink-100 shadow-xl flex items-center space-x-3 animate-fade-in">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-600"></span>
                </span>
                <span className="text-xs font-medium text-pink-600 font-mono animate-pulse">
                  {voiceText}
                </span>
              </div>
            )}
          </div>

          {/* Core Navigation Items */}
          <nav className="hidden lg:flex items-center space-x-7 text-sm font-semibold text-zinc-600">
            <button
              onClick={() => onTabChange('home')}
              className={`hover:text-pink-500 transition-colors py-2 relative ${activeTab === 'home' ? 'text-pink-600 font-bold' : ''}`}
            >
              Discover
              {activeTab === 'home' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-pink-500 rounded-full" />}
            </button>
            <button
              onClick={() => onTabChange('quiz')}
              className={`hover:text-pink-500 transition-colors flex items-center space-x-1 py-2 relative ${activeTab === 'quiz' ? 'text-pink-600 font-bold' : ''}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>AI Gift Finder</span>
              {activeTab === 'quiz' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-pink-500 rounded-full" />}
            </button>
            <button
              onClick={() => onTabChange('builder')}
              className={`hover:text-pink-500 transition-colors py-2 relative ${activeTab === 'builder' ? 'text-pink-600 font-bold' : ''}`}
            >
              Custom Builder
              {activeTab === 'builder' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-pink-500 rounded-full" />}
            </button>
            <button
              onClick={() => onTabChange('gallery')}
              className={`hover:text-pink-500 transition-colors py-2 relative ${activeTab === 'gallery' ? 'text-pink-600 font-bold' : ''}`}
            >
              Pinterest Board
              {activeTab === 'gallery' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-pink-500 rounded-full" />}
            </button>
          </nav>

          {/* Quick Actions Indicators */}
          <div className="flex items-center space-x-2 sm:space-x-3.5">
            {/* Dark mode toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-zinc-500 hover:text-pink-500 hover:bg-pink-50/50 rounded-full transition-all"
              title={isDarkMode ? "Light Mode" : "Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-zinc-650" />}
            </button>

            {/* Admin Panel Button */}
            <button
              onClick={onOpenAdmin}
              className="p-2 text-zinc-500 hover:text-pink-500 hover:bg-zinc-100/50 rounded-full transition-all relative group"
              title="Admin Workroom"
              id="admin-trigger"
            >
              <ClipboardList className="w-5 h-5" />
              <span className="absolute top-full right-0 mt-1 hidden group-hover:block bg-zinc-800 text-white text-[10px] py-1 px-2 rounded-md whitespace-nowrap shadow-md">
                Admin Studio
              </span>
            </button>

            {/* Wishlist Indicator */}
            <button
              onClick={onOpenAccount}
              className="p-2 text-zinc-500 hover:text-pink-500 hover:bg-pink-50/50 rounded-full transition-all relative"
              title="View Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-pink-500 text-pink-500' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-pink-500 rounded-full text-[10px] text-white flex items-center justify-center scale-95 font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Account Profile Trigger */}
            <button
              onClick={onOpenAccount}
              className="flex items-center space-x-1.5 pl-1.5 pr-2.5 py-1.5 bg-pink-50/70 hover:bg-pink-100/50 border border-pink-100/30 rounded-full transition-all"
              title="User Account"
              id="account-trigger"
            >
              <div className="w-6 h-6 bg-pink-200 text-xs rounded-full flex items-center justify-center font-display font-bold text-pink-700">
                K
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-zinc-700">My Cozy</span>
            </button>

          </div>

        </div>

        {/* Mobile Search - Visible under h20 only on smaller screens */}
        <div className="flex md:hidden items-center pb-4 pt-1 px-1 relative">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search amigurumi, bouquet styles..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full bg-zinc-50 border border-zinc-200/50 rounded-full pl-9 pr-10 py-1.5 text-xs text-zinc-800 focus:outline-none focus:border-pink-300 focus:bg-white transition-all"
            />
            <button 
              onClick={startVoiceListen}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-emerald-500"
            >
              {isListening ? (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <Mic className="w-3.5 h-3.5 text-red-500" />
                </span>
              ) : (
                <Mic className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

      </div>
    </header>
  );
}
