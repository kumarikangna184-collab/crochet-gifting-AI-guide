import React, { useState, FormEvent } from 'react';
import { InspirationPhoto } from '../types';
import { INSPIRATION_PHOTOS } from '../data';
import { Heart, Plus, Share2, Upload, ExternalLink, MessageSquare, Check, Sparkle } from 'lucide-react';

interface GallerySectionProps {
  onAddToWishlist: (pId: string) => void;
  wishlist: string[];
}

export default function GallerySection({ onAddToWishlist, wishlist }: GallerySectionProps) {
  const [photos, setPhotos] = useState<InspirationPhoto[]>(INSPIRATION_PHOTOS);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('bouquets');
  const [newCreator, setNewCreator] = useState('@MyCraftLoop');
  const [imageUrl, setImageUrl] = useState('');

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleLike = (id: string) => {
    setPhotos(prev =>
      prev.map(p => {
        if (p.id === id) {
          const isSaved = wishlist.includes(p.title);
          return { ...p, likes: p.likes + (isSaved ? -1 : 1) };
        }
        return p;
      })
    );
  };

  const handleShare = (p: InspirationPhoto, idx: number) => {
    // Generate simple share click triggers
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCreatePattern = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    // Default aesthetic fallbacks if standard image url empty
    const finalImage = imageUrl || 'https://images.unsplash.com/photo-1559251606-c623743a6d76?q=80&w=600&auto=format&fit=crop';
    
    const newDoc: InspirationPhoto = {
      id: `custom-insp-${Date.now()}`,
      url: finalImage,
      title: newTitle,
      category: newCategory,
      likes: Math.floor(10 + Math.random() * 50),
      saved: false,
      creator: newCreator.startsWith('@') ? newCreator : `@${newCreator}`
    };

    setPhotos(prev => [newDoc, ...prev]);
    setNewTitle('');
    setImageUrl('');
    setShowUploadModal(false);
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4" id="pinterest-inspiration-board">
      
      {/* Grid Headers */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 pb-4 border-b border-pink-50/70">
        <div className="text-left mb-4 md:mb-0">
          <div className="flex items-center space-x-1">
            <span className="text-xl">🌸</span>
            <h3 className="font-display font-bold text-2xl text-zinc-800">
              Korean Pinterest Inspiration Board
            </h3>
          </div>
          <p className="text-xs text-zinc-550">
            Highly trending crochet aesthetics & handmade patterns submitted by our community
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="bg-white hover:bg-neutral-50 text-zinc-800 border border-zinc-200/80 px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center space-x-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4 text-pink-500" />
          <span>Upload Crochet Design Pattern</span>
        </button>
      </div>

      {/* Masonry-Style Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
        {photos.map((photo, idx) => {
          const isSaved = wishlist.includes(photo.title);
          return (
            <div
              key={photo.id}
              className="break-inside-avoid bg-white rounded-3xl border border-zinc-200/40 shadow-sm hover:shadow-md transition-all overflow-hidden relative group"
            >
              
              {/* Image & Hover details overlay */}
              <div className="relative overflow-hidden">
                <img
                  src={photo.url}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Badge top-left */}
                <span className="absolute top-3.5 left-3.5 text-[9px] font-mono font-bold uppercase py-1 px-2.5 bg-white/90 backdrop-blur-sm text-zinc-700 rounded-full shadow-sm">
                  #{photo.category}
                </span>

                {/* Cover hovering trigger action icons */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                  <button
                    onClick={() => onAddToWishlist(photo.title)}
                    className="p-3 bg-white rounded-full text-zinc-650 hover:text-pink-500 shadow-md transition-all"
                    title={isSaved ? "Saved to favorites" : "Favorite Idea"}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-pink-500 text-pink-500' : ''}`} />
                  </button>

                  <button
                    onClick={() => handleLike(photo.id)}
                    className="p-3 bg-white rounded-full text-zinc-650 hover:text-pink-500 shadow-md transition-all font-mono text-xs font-semibold"
                    title="Like Pattern"
                  >
                    👍 {photo.likes}
                  </button>
                </div>

              </div>

              {/* Bottom detail text */}
              <div className="p-4 space-y-2.5 bg-white">
                <h4 className="font-display font-medium text-xs text-zinc-800 leading-snug">
                  {photo.title}
                </h4>
                
                <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
                  <span className="font-sans font-semibold text-zinc-650 flex items-center space-x-1">
                    <span>by</span>
                    <span className="text-pink-500">{photo.creator}</span>
                  </span>
                  
                  <div className="flex items-center space-x-1">
                    <button 
                      onClick={() => handleShare(photo, idx)}
                      className="p-1 hover:text-zinc-700 transition-colors"
                      title="Copy Share Link"
                    >
                      {copiedIndex === idx ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* UPLOAD DESIGN PATTERN DIALOG / MODAL */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl border border-pink-100 max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-fade-in text-left">
            
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center space-x-2">
                <span className="p-2 bg-pink-100/50 text-pink-500 rounded-xl">
                  <Upload className="w-4 h-4" />
                </span>
                <h4 className="font-display font-bold text-base text-zinc-800 font-sans">
                  Submit amigurumi design pattern
                </h4>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="text-zinc-400 hover:text-zinc-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePattern} className="space-y-4">
              
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">PINTEREST CRATION TITLE</label>
                <input
                  type="text"
                  placeholder="e.g. Handmade Chunky Sloth Coffee Sleeve"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-pink-300"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">IMAGE URL (OR LEAVE EMPTY FOR CUTE TOY)</label>
                <input
                  type="url"
                  placeholder="e.g. https://images.unsplash.com/photo-..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-pink-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">CATEGORY</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                  >
                    <option value="bouquets">💐 Flower Bouquets</option>
                    <option value="plushies">🧸 Cozy Plushies</option>
                    <option value="decor">🪴 Desktop/Home Decor</option>
                    <option value="customized">🔑 Keychains & Cozies</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">CREATOR HANDLE</label>
                  <input
                    type="text"
                    required
                    value={newCreator}
                    onChange={(e) => setNewCreator(e.target.value)}
                    className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-pink-300"
                  />
                </div>
              </div>

              <div className="bg-pink-50/50 p-3 rounded-2xl text-[10px] text-zinc-500 border border-pink-100 flex items-start space-x-2">
                <Sparkle className="w-4 h-4 text-pink-500 flex-shrink-0" />
                <span>Submitted patterns are instantly compiled onto the live Pinterest board. Ideal for matching with physical cotton yarns.</span>
              </div>

              <button
                type="submit"
                className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs py-3 rounded-2xl shadow-md transition-all flex items-center justify-center space-x-1.5"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Deploy Design to Board</span>
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
