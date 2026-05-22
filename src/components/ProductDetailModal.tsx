import { useState } from 'react';
import { Product, Order } from '../types';
import { Truck, Sparkles, Heart, Check, Info, Box, MessageSquare } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddOrder: (order: Order) => void;
  onAddToWishlist: (pId: string) => void;
  wishlist: string[];
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddOrder,
  onAddToWishlist,
  wishlist
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Blush Pink');
  const [embroideredName, setEmbroideredName] = useState('');
  const [ordered, setOrdered] = useState(false);

  const isSaved = wishlist.includes(product.id);

  const handleCheckout = () => {
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      productName: product.name,
      productImage: product.image,
      price: product.price,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Received',
      trackingNumber: `KORYARN-ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      customization: {
        primaryColor: selectedColor,
        accentColor: 'Golden Straw',
        embroideryName: embroideredName || 'Original',
        specialNote: product.tagline
      }
    };

    onAddOrder(newOrder);
    setOrdered(true);
    setTimeout(() => {
      setOrdered(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
      
      {/* Container */}
      <div className="bg-white rounded-3xl border border-pink-100 max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-8 animate-fade-in text-left">
        
        {/* Close Button top-right */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-zinc-750 font-bold p-1 bg-zinc-100/50 hover:bg-zinc-100 rounded-full"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          
          {/* Left Grid: Cover & Story */}
          <div className="space-y-4">
            <div className="relative aspect-video sm:aspect-square rounded-2xl overflow-hidden border border-pink-100">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 right-3 bg-white/95 text-[10px] uppercase font-mono px-2.5 py-1 rounded-full text-zinc-700 font-bold shadow-sm">
                Skill Level: {product.difficultyScale}
              </span>
            </div>

            {/* Story block */}
            <div className="bg-peach-55/30 bg-[#FAF7F2] p-4.5 rounded-2xl border border-pink-100/40 text-[11px] leading-relaxed">
              <div className="flex items-center space-x-1 text-pink-700 font-bold font-display uppercase text-xs mb-1">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Handmade Story</span>
              </div>
              <p className="text-zinc-650 leading-relaxed italic">
                "{product.handmadeStory}"
              </p>
            </div>

            {/* General Specs */}
            <div className="grid grid-cols-2 gap-3 text-[11px] font-mono">
              <div className="bg-zinc-50 p-3 rounded-xl border border-zinc-200/50">
                <span className="text-zinc-400 block font-semibold uppercase font-sans">MATERIALS</span>
                <span className="text-zinc-750 leading-snug mt-1 inline-block">
                  {product.materials.join(', ')}
                </span>
              </div>
              <div className="bg-zinc-50 p-3 rounded-xl border border-zinc-200/50">
                <span className="text-zinc-400 block font-semibold uppercase font-sans">DIMENSIONS</span>
                <span className="text-zinc-750 leading-snug mt-1 inline-block">
                  {product.dimensions}
                </span>
              </div>
            </div>
          </div>

          {/* Right Grid: Buying Options */}
          <div className="space-y-5">
            <div className="space-y-1.5">
              <span className="text-[10px] px-2.5 py-0.5 bg-pink-100/45 text-pink-600 font-semibold rounded-full border border-pink-200 tracking-wider">
                {product.category.toUpperCase()}
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-900 leading-tight">
                {product.name}
              </h3>
              <p className="text-xs text-pink-400 italic font-medium leading-none">
                "{product.tagline}"
              </p>
            </div>

            {/* Fast facts row */}
            <div className="flex items-center space-x-4 border-y border-zinc-150 py-3 text-xs">
              <div className="flex items-center space-x-1 text-zinc-650 font-bold">
                <span className="text-amber-400 font-sans">★</span>
                <span>{product.rating}</span>
                <span className="text-zinc-450 font-normal font-mono text-[10px]">({product.reviewsCount} reviews)</span>
              </div>
              
              <div className="w-px h-4 bg-zinc-200" />

              <div className="flex items-center space-x-1 text-emerald-600 font-semibold.">
                <Truck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Delivered in {product.estimatedDeliveryDays} days (Pan India)</span>
              </div>
            </div>

            {/* Cost highlight */}
            <div className="flex items-baseline space-x-2">
              <span className="font-mono text-2xl font-bold text-zinc-800">
                ₹{product.price} INR
              </span>
              <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider font-mono">
                All-in price
              </span>
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed">
              {product.description}
            </p>

            {/* Custom Choices parameters */}
            {product.customizable && (
              <div className="space-y-4 border-t pt-4">
                
                {/* Threads Swatch */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">CHOOSE CUSTOM SKEIN COLOR</label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`text-xs px-3 py-1.5 rounded-full border transition-all flex items-center space-x-1.5 ${
                          selectedColor === color
                            ? 'bg-pink-50 border-pink-400 font-semibold'
                            : 'bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-650'
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full bg-pink-300 shadow-inner" />
                        <span>{color}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Signature input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">EMBROIDER INCOMING LABEL MESSAGE (FREE)</label>
                  <input
                    type="text"
                    placeholder="Examples: To Mom, Bestie, Sleepy Dino..."
                    value={embroideredName}
                    onChange={(e) => setEmbroideredName(e.target.value)}
                    maxLength={20}
                    className="w-full border border-zinc-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-pink-300 placeholder:text-zinc-450"
                  />
                </div>

              </div>
            )}

            {/* Care instructions panel */}
            <div className="bg-zinc-50 p-3.5 rounded-2xl border border-zinc-200/50 text-[10px] text-zinc-500 leading-relaxed flex items-start space-x-1.5">
              <Info className="w-4 h-4 text-zinc-400 flex-shrink-0" />
              <span>
                <strong>Care Instructions:</strong> {product.careInstructions}
              </span>
            </div>

            {/* Core buttons */}
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={handleCheckout}
                disabled={ordered}
                className={`flex-1 text-sm font-display font-semibold py-3 px-4 rounded-2xl shadow-md transition-all text-center flex items-center justify-center space-x-2 ${
                  ordered
                    ? 'bg-emerald-500 text-white pointer-events-none'
                    : 'bg-pink-500 hover:bg-pink-600 text-white shadow-pink-100'
                }`}
              >
                {ordered ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Added to My Orders Dashboard!</span>
                  </>
                ) : (
                  <>
                    <Box className="w-4 h-4" />
                    <span>Order Custom Token</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onAddToWishlist(product.id)}
                className="p-3 bg-white hover:bg-pink-50 text-zinc-400 hover:text-pink-500 border border-zinc-200 rounded-2xl transition-all"
                title="Favorite Item"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-pink-500 text-pink-500' : ''}`} />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
