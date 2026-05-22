import { useState } from 'react';
import { Sparkles, MessageCircle, ShoppingBag, Heart, CheckCircle, Gift } from 'lucide-react';
import { Order } from '../types';

interface BuilderSectionProps {
  onAddOrder: (order: Order) => void;
  onAddToWishlist: (pId: string) => void;
  wishlist: string[];
}

const COLOR_MAP: Record<string, string> = {
  'Aesthetic Nude Pink': '#DFC1B7',
  'Blush Dusty Rose': '#C28271',
  'Warm Oatmeal Beige': '#FAF5F2',
  'Boba Sand Beige': '#DFCFA5',
  'Warm Wheat Ivory': '#FAF6F0',
  'Clay Terracotta': '#A86555'
};

const WRAPPERS = [
  { id: 'kraft', name: 'Korean Kraft Wax Wrap & Cozy Twines', price: 90 },
  { id: 'satin', name: 'Pastel Blush Satin wrap with Double bows', price: 150 },
  { id: 'minimalist', name: 'Minimal Transparent Cellophane sheeting', price: 50 },
  { id: 'lace', name: 'Exquisite Organza lace ruffle layer liner', price: 200 }
];

export default function BuilderSection({
  onAddOrder,
  onAddToWishlist,
  wishlist
}: BuilderSectionProps) {
  const [model, setModel] = useState<'bouquet' | 'plushie' | 'pot' | 'keychain'>('bouquet');
  const [primaryColor, setPrimaryColor] = useState('Aesthetic Nude Pink');
  const [accentColor, setAccentColor] = useState('Warm Oatmeal Beige');
  const [embroideryName, setEmbroideryName] = useState('With Love');
  const [wrapper, setWrapper] = useState('kraft');
  const [ordered, setOrdered] = useState(false);

  // Computed visual parameters
  const primaryHex = COLOR_MAP[primaryColor] || '#DFC1B7';
  const accentHex = COLOR_MAP[accentColor] || '#FAF5F2';

  const basePrice = model === 'bouquet' ? 1299 : model === 'plushie' ? 899 : model === 'pot' ? 699 : 349;
  const wrapPrice = WRAPPERS.find(w => w.id === wrapper)?.price || 0;
  const totalPrice = basePrice + wrapPrice;

  const handleOrder = () => {
    const newOrder: Order = {
      id: `custom-build-${Date.now()}`,
      productName: `Custom Crafted ${model === 'bouquet' ? 'Floral Blossom' : model === 'plushie' ? 'Amigurumi Mascot' : model === 'pot' ? 'Desktop Succulent' : 'Comfort Keychain'}`,
      productImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=350&auto=format&fit=crop',
      price: totalPrice,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Received',
      trackingNumber: `KORYARN-CUSTOM-${Math.floor(100000 + Math.random() * 900000)}`,
      customization: {
        primaryColor,
        accentColor,
        embroideryName,
        specialNote: `Wrapping wrapper specified: ${wrapper}. Custom amigurumi builder online compilation.`
      }
    };

    onAddOrder(newOrder);
    setOrdered(true);
    setTimeout(() => setOrdered(false), 3000);
  };

  // WhatsApp share generator
  const getWhatsAppShareLink = () => {
    const shareText = encodeURIComponent(
      `💖 Look at this custom crochet token I designed on Soothe Yarn!
🧶 Model: Custom ${model.toUpperCase()}
🎨 Theme Threads: ${primaryColor} with ${accentColor} accents
✨ Ribbon/Wrap: ${WRAPPERS.find(w => w.id === wrapper)?.name}
🏷️ Custom Signature Message: "${embroideryName}"
What do you think? Feel free to order one or create yours! `
    );
    return `https://api.whatsapp.com/send?text=${shareText}`;
  };

  return (
    <div className="py-8 max-w-6xl mx-auto px-4" id="custom-builder-section">
      
      {/* Headers */}
      <div className="text-center mb-8">
        <span className="px-3.5 py-1 bg-pink-10/70 border border-pink-200/50 rounded-full text-pink-600 text-xs font-semibold tracking-wider font-display">
          LIVE CUSTOMIZATION STUDIO
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-800 mt-2">
          Design Everlasting Craft Works
        </h2>
        <p className="text-sm text-zinc-500 max-w-lg mx-auto mt-1">
          Select soft-twisted Turkish threads, color accents, wrap ribbons, and sew custom name tags with immediate previews.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start mt-8">
        
        {/* LEFT COLUMN: INTERACTIVE PREVIEW PANEL */}
        <div className="lg:col-span-5 bg-cream/90 rounded-3xl border border-pink-100 shadow-xl p-6 text-center sticky top-24">
          <h4 className="text-xs font-mono font-bold text-pink-400 tracking-wider text-left mb-4 uppercase">
            LIVE PREVIEW CANVAS
          </h4>

          {/* SVG Canvas Container */}
          <div className="w-full aspect-square bg-[#FAF7F2] rounded-2xl border border-pink-100/40 relative flex items-center justify-center p-6 shadow-inner overflow-hidden">
            
            {/* Background Korean Lattice mesh */}
            <div className="absolute inset-0 bg-grid-[#E9D5FF] opacity-10 pointer-events-none" />

            {/* Simulated shadow */}
            <div className="absolute bottom-6 w-3/5 h-4 bg-zinc-200/50 rounded-full blur-md" />

            {/* Model 1: BOUQUET PREVIEW */}
            {model === 'bouquet' && (
              <svg className="w-48 h-48 drop-shadow-md z-10" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Wrap Paper */}
                <path d="M60 180 L140 180 L160 100 L40 100 Z" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" />
                <path d="M40 100 L100 180 L160 100" stroke="#F472B6" strokeWidth="2.5" strokeDasharray="3 3" />
                
                {/* Tulip Flower 1 (Primary Loop Color) */}
                <g transform="translate(10, 0)">
                  <path d="M90 100 L90 50" stroke="#86EFAC" strokeWidth="3" />
                  <rect x="75" y="40" width="30" height="36" rx="15" fill={primaryHex} />
                  <path d="M75 50 Q90 60 105 50" fill="none" stroke="#FAF7F2" strokeWidth="1.5" />
                </g>

                {/* Tulip Flower 2 (Accent Color) */}
                <g transform="translate(-25, -5)">
                  <path d="M90 100 L90 60" stroke="#86EFAC" strokeWidth="3" />
                  <rect x="75" y="50" width="30" height="36" rx="15" fill={accentHex} />
                  <path d="M75 60 Q90 70 105 60" fill="none" stroke="#FAF7F2" strokeWidth="1.5" />
                </g>

                {/* Lavender Sprigs */}
                <g transform="translate(30,-15)">
                  <path d="M90 100 L90 50" stroke="#86EFAC" strokeWidth="2" />
                  <circle cx="90" cy="45" r="5" fill="#D8B4FE" />
                  <circle cx="85" cy="53" r="5" fill="#C084FC" />
                  <circle cx="95" cy="53" r="5" fill="#C084FC" />
                  <circle cx="90" cy="61" r="5" fill="#A855F7" />
                </g>

                {/* Ribbons */}
                <ellipse cx="100" cy="155" rx="14" ry="7" fill={accentHex} stroke="#D97706" strokeWidth="1" />
                <rect x="95" y="155" width="10" height="30" rx="4" fill={accentHex} />
              </svg>
            )}

            {/* Model 2: PLUSHIE PREVIEW */}
            {model === 'plushie' && (
              <svg className="w-48 h-48 drop-shadow-md z-10" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Ears */}
                <circle cx="65" cy="65" r="22" fill={primaryHex} stroke="#3F3F46" strokeWidth="2.5" />
                <circle cx="135" cy="65" r="22" fill={primaryHex} stroke="#3F3F46" strokeWidth="2.5" />
                <circle cx="65" cy="65" r="12" fill={accentHex} />
                <circle cx="135" cy="65" r="12" fill={accentHex} />

                {/* Main Body */}
                <rect x="50" y="65" width="100" height="90" rx="45" fill={primaryHex} stroke="#3F3F46" strokeWidth="3" />
                
                {/* Cheek Blush */}
                <circle cx="70" cy="105" r="10" fill="#FDA4AF" opacity="0.8" />
                <circle cx="130" cy="105" r="10" fill="#FDA4AF" opacity="0.8" />

                {/* Safety Eyes */}
                <circle cx="80" cy="95" r="6" fill="#18181B" />
                <circle cx="78" cy="93" r="2" fill="white" />
                <circle cx="120" cy="95" r="6" fill="#18181B" />
                <circle cx="118" cy="93" r="2" fill="white" />

                {/* Sewn Nose */}
                <path d="M96 103 L104 103 L100 108 Z" fill="#3F3F46" />

                {/* Smiley Mouth */}
                <path d="M95 113 Q100 117 105 113" stroke="#3F3F46" strokeWidth="2" strokeLinecap="round" fill="none" />

                {/* Crochet pattern stitch overlay (grid texture) */}
                <path d="M60 85 H140 M60 105 H140 M60 125 H140" stroke="white" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 3"/>
                <path d="M70 70 V150 M90 70 V150 M110 70 V150" stroke="white" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 3"/>
              </svg>
            )}

            {/* Model 3: DEKTOP POT SUCULENT PREVIEW */}
            {model === 'pot' && (
              <svg className="w-48 h-48 drop-shadow-md z-10" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Soil line */}
                <ellipse cx="100" cy="118" rx="40" ry="12" fill="#78350F" />

                {/* Crochet Terracotta Pot */}
                <path d="M65 110 L135 110 L125 170 L75 170 Z" fill={accentHex} stroke="#CA8A04" strokeWidth="2.5" />
                <rect x="60" y="100" width="80" height="15" rx="5" fill={accentHex} stroke="#CA8A04" strokeWidth="2.5" />

                {/* Succulent Leaves */}
                <path d="M100 105 Q120 60 110 50 Q100 65 100 105" fill={primaryHex} stroke="#047857" strokeWidth="1.5" />
                <path d="M100 105 Q80 60 90 50 Q100 65 100 105" fill={primaryHex} stroke="#047857" strokeWidth="1.5" />
                <path d="M100 105 Q140 75 125 65 Q110 75 100 105" fill={primaryHex} stroke="#047857" strokeWidth="1.5" />
                <path d="M100 105 Q60 75 75 65 Q90 75 100 105" fill={primaryHex} stroke="#047857" strokeWidth="1.5" />

                {/* Cute eyes on the pot */}
                <circle cx="90" cy="140" r="3.5" fill="black" />
                <circle cx="110" cy="140" r="3.5" fill="black" />
                <path d="M98 146 Q100 148 102 146" stroke="black" strokeWidth="1.5" fill="none" />
              </svg>
            )}

            {/* Model 4: COZY SLOTH KEYCHAIN PREVIEW */}
            {model === 'keychain' && (
              <svg className="w-48 h-48 drop-shadow-md z-10" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Keychain ring */}
                <circle cx="100" cy="35" r="15" stroke="#94A3B8" strokeWidth="4" fill="none" />
                <line x1="100" y1="50" x2="100" y2="70" stroke="#94A3B8" strokeWidth="5" />

                {/* Sloth face body */}
                <circle cx="100" cy="110" r="45" fill={primaryHex} stroke="#1E293B" strokeWidth="2" />
                
                {/* Head accent ring */}
                <rect x="75" y="90" width="50" height="35" rx="10" fill={accentHex} stroke="#1E293B" strokeWidth="1" />

                {/* Sleepy Eyes */}
                <path d="M80 105 Q88 112 92 105" stroke="black" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M108 105 Q116 112 120 105" stroke="black" strokeWidth="2.5" strokeLinecap="round" fill="none" />

                {/* Pink Nose */}
                <circle cx="100" cy="115" r="5" fill="#F43F5E" />
              </svg>
            )}

            {/* LIVE CUSTOM EMBROIDED RIBBON MESSAGE STRIP */}
            {embroideryName && (
              <div 
                className="absolute bottom-1/4 left-1/2 -translate-x-1/2 bg-white px-3.5 py-1.5 rounded-full border-2 border-dashed border-pink-300 shadow-md flex items-center space-x-1 z-20 hover:scale-105 transition-transform"
                title="Embroidered Label"
              >
                <span className="text-[10px] font-mono font-bold text-pink-400 uppercase">🧵 SIGNATURE:</span>
                <span className="text-xs font-display font-semibold text-zinc-700 italic tracking-wide">
                  "{embroideryName}"
                </span>
              </div>
            )}

          </div>

          {/* Pricing Calculator in canvas */}
          <div className="mt-5 flex items-center justify-between bg-[#FAF7F2] border border-pink-100 p-3.5 rounded-2xl">
            <div className="text-left">
              <p className="text-[10px] text-zinc-400 font-mono">ESTIMATED EXCLUSIVE PRICE</p>
              <h5 className="text-lg font-bold text-zinc-800 font-mono">₹{totalPrice} INR</h5>
            </div>
            
            <span className="text-[10px] bg-pink-100/50 border border-pink-200 text-pink-600 font-bold px-2.5 py-1 rounded-lg">
              🧶 Turkish Twist Cotton yarn
            </span>
          </div>

          {/* Prompt Share buttons below preview */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={handleOrder}
              disabled={ordered}
              className={`text-xs py-2.5 px-4 rounded-xl font-semibold shadow-sm transition-all text-center flex items-center justify-center space-x-1.5 ${
                ordered 
                  ? 'bg-emerald-500 text-white pointer-events-none'
                  : 'bg-zinc-800 hover:bg-zinc-900 text-white'
              }`}
            >
              {ordered ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Stitched & Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Secure Custom Craft</span>
                </>
              )}
            </button>

            <a
              href={getWhatsAppShareLink()}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs py-2.5 px-2 rounded-xl font-semibold flex items-center justify-center space-x-1.5 border border-emerald-200 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-800 text-emerald-100" />
              <span>Share custom specs</span>
            </a>
          </div>

        </div>

        {/* RIGHT COLUMN: CUSTOMIZER OPTIONS FORM */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-pink-100/50 shadow-lg p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-pink-100 text-pink-600 rounded-lg">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-zinc-800">
                Choose Your Amigurumi Parameters
              </h3>
              <p className="text-xs text-zinc-400">Specifying premium organic non-fade fabrics</p>
            </div>
          </div>

          {/* 1. Base Model Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-450 font-mono tracking-wider">BASE SILHOUETTE SELECT</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'bouquet', label: 'Floral Bouquet', icon: '💐', price: 1299 },
                { id: 'plushie', label: 'Mascot Plushie', icon: '🧸', price: 899 },
                { id: 'pot', label: 'Clover Soil Pot', icon: '🪴', price: 699 },
                { id: 'keychain', label: 'Pocket Keychain', icon: '🔑', price: 349 }
              ].map((style) => (
                <button
                  key={style.id}
                  onClick={() => setModel(style.id as any)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    model === style.id
                      ? 'bg-pink-50 border-pink-400 ring-2 ring-pink-100/30 font-semibold'
                      : 'bg-zinc-50/50 hover:bg-zinc-50 border-zinc-200'
                  }`}
                >
                  <span className="text-xl block">{style.icon}</span>
                  <span className="text-xs text-zinc-800 mt-1 block leading-tight">{style.label}</span>
                  <span className="text-[10px] text-zinc-400 font-mono block mt-0.5">₹{style.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Primary Color Swatch */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-450 font-mono tracking-wider">PRIMARY THREAD COLOR</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {Object.keys(COLOR_MAP).map((colorName) => {
                const hex = COLOR_MAP[colorName];
                return (
                  <button
                    key={colorName}
                    onClick={() => setPrimaryColor(colorName)}
                    className={`flex items-center space-x-2.5 p-2 rounded-xl border text-xs transition-all text-left ${
                      primaryColor === colorName
                        ? 'bg-pink-50/30 border-pink-400 font-semibold'
                        : 'bg-white hover:bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-zinc-200 shadow-inner block"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="text-xs text-zinc-7 cleaning-line">{colorName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Accent Color Swatch */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-350 font-mono tracking-wider">ACCENT DETAILS COLOR</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {Object.keys(COLOR_MAP).map((colorName) => {
                const hex = COLOR_MAP[colorName];
                return (
                  <button
                    key={colorName}
                    onClick={() => setAccentColor(colorName)}
                    className={`flex items-center space-x-2.5 p-2 rounded-xl border text-xs transition-all text-left ${
                      accentColor === colorName
                        ? 'bg-pink-50/30 border-pink-400 font-semibold'
                        : 'bg-white hover:bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-zinc-200 shadow-inner block"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="text-xs text-zinc-7 cleaning-line">{colorName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Ribbon wrapping Selection */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-350 font-mono tracking-wider">KOREAN ACCESSORIES & LININGS</label>
            <div className="space-y-2">
              {WRAPPERS.map((wrap) => (
                <button
                  key={wrap.id}
                  onClick={() => setWrapper(wrap.id)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                    wrapper === wrap.id
                      ? 'bg-pink-50/40 border-pink-400 font-semibold shadow-sm'
                      : 'bg-white hover:bg-zinc-50 border-zinc-200'
                  }`}
                >
                  <span className="text-zinc-700">{wrap.name}</span>
                  <span className="font-mono text-zinc-500">+₹{wrap.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 5. Custom Signature Embroidery text input */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-450 font-mono tracking-wider">SEWN SIGNATURE MESSAGE (MAX 25 CHARACTERS)</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Examples: To My Love, Best Mom, Sparkles..."
                maxLength={25}
                value={embroideryName}
                onChange={(e) => setEmbroideryName(e.target.value)}
                className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-pink-300 placeholder:text-zinc-400"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-zinc-400 font-mono font-bold uppercase">
                {embroideryName.length}/25
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
