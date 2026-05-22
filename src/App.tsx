import { useState } from 'react';
import { Product, Order, UserAccount, AIRecommendation, QuizInput } from './types';
import { PRODUCTS, CATEGORIES, CUSTOMER_REVIEWS } from './data';

import Header from './components/Header';
import QuizSection from './components/QuizSection';
import BuilderSection from './components/BuilderSection';
import GallerySection from './components/GallerySection';
import Chatbot from './components/Chatbot';
import ProductDetailModal from './components/ProductDetailModal';
import AccountDrawer from './components/AccountDrawer';
import AdminPanel from './components/AdminPanel';

import { Sparkles, Heart, Star, Compass, ShoppingBag, Eye, Calendar, ArrowRight, MessageSquare, Instagram, Shield, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // UI Panels states
  const [accountOpen, setAccountOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Core User states
  const [account, setAccount] = useState<UserAccount>({
    wishlist: ['lavender-garden', 'daisy-coaster-set'],
    savedRecommendations: [
      {
        id: 'rec-saved-1',
        timestamp: 'May 20, 2026',
        query: {
          ageGroup: 'adults',
          occasion: 'anniversary',
          budget: 1500,
          relationship: 'spouse',
          aesthetic: 'korean_minimalist',
          colors: ['Blush Pink', 'Cream'],
          giftType: 'bouquet'
        },
        recommendations: [
          {
            id: 'p-1',
            title: 'Korean Eternal Peachy Tulip Trio',
            description: 'Three beautiful padded cotton tulips nestled with green leaves in a paper wrapping.',
            estimatedCost: 1250,
            difficulty: 'Medium',
            whyItFits: 'Represents warm growing support fitting an anniversary gift.',
            diyTips: 'Sew tulip head closed using basic invisible stitches.',
            aestheticTag: 'Korean Minimalist'
          }
        ]
      }
    ],
    recentViews: ['lavender-garden', 'chubby-strawberry-dino'],
    orders: [
      {
        id: 'ord-baseline-1',
        productName: 'Chubby Amigurumi Strawberry Dino',
        productImage: 'https://images.unsplash.com/photo-1559251606-c623743a6d76?q=80&w=250&auto=format&fit=crop',
        price: 899,
        date: 'May 18, 2026',
        status: 'Crocheting',
        trackingNumber: 'KORYARN-BASE-8841',
        customization: {
          primaryColor: 'Rose Quartz Pink',
          accentColor: 'Glacier Ice Blue',
          embroideryName: 'For Sis',
          specialNote: 'Dino wearing tiny strawberry cap.'
        }
      }
    ]
  });

  // Basket & Catalog handlers
  const handleAddToWishlist = (id: string) => {
    setAccount(prev => {
      const exists = prev.wishlist.includes(id);
      const updated = exists 
        ? prev.wishlist.filter(item => item !== id)
        : [...prev.wishlist, id];
      return { ...prev, wishlist: updated };
    });
  };

  const handleSelectProduct = (p: Product) => {
    setSelectedProduct(p);
    setAccount(prev => {
      const views = prev.recentViews.includes(p.id)
        ? prev.recentViews
        : [p.id, ...prev.recentViews].slice(0, 8); // cap size
      return { ...prev, recentViews: views };
    });
  };

  const handleAddOrder = (order: Order) => {
    setAccount(prev => ({
      ...prev,
      orders: [order, ...prev.orders]
    }));
  };

  const handleSaveRecommendation = (query: QuizInput, recs: AIRecommendation[]) => {
    const newSheet = {
      id: `rec-sheet-${Date.now()}`,
      timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      query,
      recommendations: recs
    };
    setAccount(prev => ({
      ...prev,
      savedRecommendations: [newSheet, ...prev.savedRecommendations]
    }));
  };

  // Admin modifiers
  const handleAddProduct = (p: Product) => {
    setProducts(prev => [p, ...prev]);
  };

  const handleUpdateProductPrice = (id: string, price: number) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, price } : p));
  };

  const handleUpdateOrderStatus = (id: string, status: Order['status']) => {
    setAccount(prev => ({
      ...prev,
      orders: prev.orders.map(o => o.id === id ? { ...o, status } : o)
    }));
  };

  // Master filters
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.handmadeStory.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'kids') return matchesSearch && p.ages.includes('kids');
    if (selectedCategory === 'teens') return matchesSearch && p.ages.includes('teens');
    if (selectedCategory === 'adults') return matchesSearch && p.ages.includes('adults');
    if (selectedCategory === 'elderly') return matchesSearch && p.ages.includes('elderly');
    
    // exact category filter
    return matchesSearch && p.category === selectedCategory;
  });

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${isDarkMode ? 'dark bg-zinc-900 text-zinc-100' : 'bg-[#FAF8F5]'}`}>
      
      {/* Header element */}
      <Header
        onTabChange={setActiveTab}
        activeTab={activeTab}
        wishlistCount={account.wishlist.length}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onSearch={setSearchQuery}
      />

      <main className="flex-1">
        
        {/* TAB 1: DISCOVER VIEW (MAIN HOMEPAGE) */}
        {activeTab === 'home' && (
          <div className="space-y-16 pb-20 animate-fade-in">
            
            {/* HERO BANNER SECTION */}
            <section className="relative overflow-hidden pt-12 pb-16 bg-cream border-b border-pink-100/50">
              
              {/* Organic background bubbles */}
              <div className="absolute top-10 left-1/4 w-72 h-72 bg-pink-100/40 rounded-full blur-3xl -z-10" />
              <div className="absolute bottom-5 right-1/4 w-80 h-80 bg-purple-100/45 rounded-full blur-3xl -z-10" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8 items-center text-left">
                
                {/* Left content block */}
                <div className="md:col-span-7 space-y-6">
                  
                  <span className="inline-flex items-center space-x-1 px-3 py-1 bg-pink-50 border border-pink-200 text-pink-600 text-xs font-bold rounded-full font-display">
                    <span>✨ Everyday everlasting warmth</span>
                  </span>

                  <h2 className="font-display font-bold text-4xl sm:text-6xl text-zinc-900 tracking-tight leading-none leading-[1.05]">
                    Handmade <span className="text-pink-500 underline decoration-dashed decoration-pink-300">Crochet</span> Gifting AI Guide
                  </h2>

                  <p className="text-sm sm:text-base text-zinc-500 leading-relaxed max-w-xl">
                    Discover, customize, and orchestrate gorgeous hand-knitted flower bouquets, pocket amigurumis, and cozy plush toys. Woven with Turkish thread and detailed by sovereign AI coaches.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => setActiveTab('quiz')}
                      className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-sm px-6 py-3 rounded-2xl transition-all shadow-lg shadow-pink-100 flex items-center space-x-2"
                    >
                      <Sparkles className="w-4 h-4 text-pink-200 fill-white" />
                      <span>Configure with AI Quiz</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('builder')}
                      className="bg-zinc-800 hover:bg-zinc-900 text-white font-semibold text-sm px-5 py-3 rounded-2xl transition-all shadow-md flex items-center space-x-1.5"
                    >
                      <span>Custom Design Builder</span>
                    </button>
                  </div>

                  {/* Trust factors */}
                  <div className="flex items-center space-x-5 text-zinc-400 pt-3 text-xs font-mono">
                    <div className="flex items-center space-x-1">
                      <span className="text-emerald-500">✓</span>
                      <span>100% Cotton Bio-Dyes</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-emerald-500">✓</span>
                      <span>Elderly-Craft Artisan Network</span>
                    </div>
                  </div>

                </div>

                {/* Right graphics block: Premium visual layout */}
                <div className="md:col-span-5 relative mt-8 md:mt-0">
                  
                  <div className="aspect-square w-full max-w-sm mx-auto bg-cozy-oat rounded-full border-4 border-dashed border-pink-200/50 p-6 relative flex items-center justify-center shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=500&auto=format&fit=crop"
                      alt="Cozy Crochet Bouquet"
                      referrerPolicy="no-referrer"
                      className="rounded-full w-full h-full object-cover shadow-md hover:rotate-6 transition-transform duration-500"
                    />

                    {/* Miniature interactive card overlays */}
                    <div className="absolute top-4 -left-6 bg-white border border-pink-100 rounded-2xl p-2.5 shadow-md text-[10px] text-zinc-700 flex items-center space-x-2">
                      <div className="w-5 h-5 bg-pink-100 rounded-full flex items-center justify-center">🌸</div>
                      <div>
                        <strong>Hand-Stitched Rose</strong>
                        <p className="text-[8px] text-zinc-400 leading-none">Est. 3 hrs loop time</p>
                      </div>
                    </div>

                    <div className="absolute -bottom-4 right-2 bg-white border border-pink-100 rounded-2xl p-2.5 shadow-md text-[10px] text-zinc-700 flex items-center space-x-2">
                      <div className="w-5 h-5 bg-amber-100 rounded-full flex items-center justify-center">🧸</div>
                      <div>
                        <strong>Dino Amigurumi</strong>
                        <p className="text-[8px] text-zinc-400 leading-none">Safety glass backlocks</p>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* AI SURVEY EMBED TEASER BLOCK */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-pink-50/40 rounded-3xl border border-pink-100/50 p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between text-left gap-6 shadow-sm">
                <div className="space-y-1">
                  <div className="flex items-center space-x-1.5 text-pink-600 font-bold text-xs uppercase font-mono">
                    <Compass className="w-4 h-4 animate-spin" />
                    <span>Quick AI match proposal</span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-800">
                    Struggling for the Perfect Gifting Token?
                  </h3>
                  <p className="text-xs sm:text-xs text-zinc-500 tracking-tight">
                    Answer 6 cozy questions to let Soothe Yarn guide you towards tailored flower bouquets or custom dinos.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('quiz')}
                  className="bg-zinc-800 hover:bg-zinc-900 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-all whitespace-nowrap flex items-center space-x-1"
                >
                  <span>Trigger AI Finder Survey</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </section>

            {/* SMART CATEGORIES & ACTIVE CATALOG */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8" id="trending-catalog">
              
              {/* Category Grid headers */}
              <div className="text-left">
                <h3 className="font-display font-bold text-2xl text-zinc-800 flex items-center space-x-1.5">
                  <span>Browse Our Handmade Skeins</span>
                </h3>
                <p className="text-xs text-zinc-400">Filter everlasting gifts and plushies by category and age groups</p>
              </div>

              {/* Categories Scrollbar Tab row */}
              <div className="flex space-x-2 overflow-x-auto pb-4 scrollbar-none border-b border-pink-55">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`font-display text-xs px-4 py-2 rounded-full border whitespace-nowrap transition-all flex-shrink-0 ${
                      selectedCategory === cat.id
                        ? 'bg-pink-550 bg-pink-500 text-white border-pink-500 font-bold'
                        : 'bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-650'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Products Catalog Cards Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((p) => {
                  const isWish = account.wishlist.includes(p.id);
                  return (
                    <div
                      key={p.id}
                      className="bg-white rounded-3xl border border-pink-100/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all overflow-hidden relative flex flex-col justify-between group text-left"
                    >
                      {/* Heart Bookmark Top Right */}
                      <button
                        onClick={() => handleAddToWishlist(p.id)}
                        className="absolute top-4 right-4 z-10 p-2.5 bg-white/95 backdrop-blur-sm rounded-full text-zinc-400 hover:text-pink-500 shadow-md transition-all"
                        title="Add to Wishlist"
                      >
                        <Heart className={`w-4 h-4 ${isWish ? 'fill-pink-500 text-pink-500' : ''}`} />
                      </button>

                      {/* Cover Photo */}
                      <div 
                        onClick={() => handleSelectProduct(p)}
                        className="relative h-56 sm:h-64 cursor-pointer overflow-hidden bg-cozy-oat"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                        <span className="absolute bottom-3 left-3 bg-white/90 text-[8px] font-mono font-semibold uppercase tracking-wider py-1 px-2.5 rounded-md shadow-sm">
                          {p.category} • Delivery {p.estimatedDeliveryDays} days
                        </span>
                      </div>

                      {/* Texts */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            {/* Stars rating */}
                            <div className="flex items-center space-x-1 text-amber-400 text-xs">
                              <Star className="w-3 h-3 fill-amber-400" />
                              <span className="font-semibold text-zinc-750 font-sans">{p.rating}</span>
                              <span className="text-[10px] text-zinc-400 font-normal">({p.reviewsCount})</span>
                            </div>

                            <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                              p.difficultyScale === 'Easy' 
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                : p.difficultyScale === 'Intermediate'
                                ? 'bg-amber-50 text-amber-600 border-amber-100'
                                : 'bg-pink-50 text-pink-600 border-pink-100'
                            }`}>
                              {p.difficultyScale}
                            </span>
                          </div>

                          <h4 
                            onClick={() => handleSelectProduct(p)}
                            className="font-display font-bold text-base text-zinc-850 hover:text-pink-600 transition-colors leading-snug cursor-pointer line-clamp-1"
                          >
                            {p.name}
                          </h4>

                          <p className="text-xs text-zinc-550 leading-relaxed line-clamp-2">
                            {p.description}
                          </p>
                        </div>

                        {/* Buying toolbar bottom */}
                        <div className="mt-5 border-t pt-4 flex items-center justify-between">
                          <div className="flex flex-col text-left">
                            <span className="text-[8px] text-zinc-400 font-mono">HANDMADE WORK</span>
                            <span className="font-mono font-bold text-zinc-800 text-base">₹{p.price}</span>
                          </div>

                          <button
                            onClick={() => handleSelectProduct(p)}
                            className="bg-pink-50 hover:bg-pink-100 text-pink-600 border border-pink-200/50 font-display font-semibold text-xs py-2 px-3.5 rounded-xl transition-all flex items-center space-x-1"
                          >
                            <span>Inspect & Customise</span>
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </div>

                      </div>

                    </div>
                  );
                })}
              </div>

              {filteredProducts.length === 0 && (
                <div className="border rounded-3xl p-12 bg-white text-center max-w-md mx-auto text-zinc-400 shadow-inner">
                  <p className="text-sm">We couldn't find matching stitches for "{searchQuery}". Try "Tulip" or search in "All Magic"!</p>
                </div>
              )}
            </section>

            {/* ARTISANAL STATS & REVIEWS MAP */}
            <section className="bg-cream border-y border-pink-100/50 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
                
                {/* Headers */}
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <span className="text-xs font-mono font-bold text-pink-500 uppercase tracking-wider">CRAFT TESTIMONIALS</span>
                  <h3 className="font-display font-bold text-3xl text-zinc-800">
                    Trusted by Over 5,000+ Gift Givers
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Hear authentic feedback on stitching density, pastel wrapping paper wraps, and delivery speed
                  </p>
                </div>

                {/* Reviews Cards List */}
                <div className="grid md:grid-cols-3 gap-6">
                  {CUSTOMER_REVIEWS.map((rev) => (
                    <div key={rev.id} className="bg-[#FAF8F5]/85 border rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between hover:border-pink-200 transition-colors">
                      <div className="space-y-2.5">
                        <div className="flex items-center space-x-1 text-amber-300">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <span key={i} className="text-xs">★</span>
                          ))}
                        </div>
                        <p className="text-xs text-zinc-650 leading-relaxed italic">
                          "{rev.text}"
                        </p>
                      </div>

                      <div className="flex items-center space-x-3 pt-3 border-t">
                        <span className="text-2xl">{rev.avatar}</span>
                        <div>
                          <h5 className="font-display font-semibold text-xs text-zinc-800 leading-tight">
                            {rev.author}
                          </h5>
                          <p className="text-[9px] text-zinc-400 font-mono mt-0.5 leading-none">
                            Bought: {rev.productName} • {rev.date}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Simulated Social Instagram feed shop */}
                <div className="pt-8 border-t border-zinc-150 text-center space-y-4">
                  <div className="flex items-center justify-center space-x-1 text-pink-600 font-semibold text-xs uppercase tracking-wider font-mono">
                    <Instagram className="w-4 h-4 text-pink-500" />
                    <span>Follow @SootheYarnKorea for Daily Crochet Drops</span>
                  </div>
                  
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-3.5 max-w-3xl mx-auto">
                    {[
                      'https://images.unsplash.com/photo-1608170825938-a8ea0305d46c?q=80&w=150',
                      'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=150',
                      'https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=150',
                      'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=150',
                      'https://images.unsplash.com/photo-1544030121-6d3b378af60b?q=80&w=150',
                      'https://images.unsplash.com/photo-1559251606-c623743a6d76?q=80&w=150'
                    ].map((img, i) => (
                      <div key={i} className="aspect-square rounded-xl overflow-hidden border shadow-sm hover:scale-103 transition-transform cursor-pointer">
                        <img src={img} alt="Insta crop" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </section>

          </div>
        )}

        {/* TAB 2: AI QUIZ SECTION */}
        {activeTab === 'quiz' && (
          <QuizSection
            onAddOrder={handleAddOrder}
            onSaveRecommendation={handleSaveRecommendation}
            onAddToWishlist={handleAddToWishlist}
            wishlist={account.wishlist}
          />
        )}

        {/* TAB 3: CUSTOM BUILDER SECTION */}
        {activeTab === 'builder' && (
          <BuilderSection
            onAddOrder={handleAddOrder}
            onAddToWishlist={handleAddToWishlist}
            wishlist={account.wishlist}
          />
        )}

        {/* TAB 4: GALLERY BOARD SECTION */}
        {activeTab === 'gallery' && (
          <GallerySection
            onAddToWishlist={handleAddToWishlist}
            wishlist={account.wishlist}
          />
        )}

      </main>

      {/* FOOTER BLOCK */}
      <footer className="bg-zinc-850 bg-zinc-900 border-t border-zinc-800 text-zinc-400 py-12 text-sm text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8">
          
          {/* Brand info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🧶</span>
              <h4 className="font-display font-bold text-white text-lg tracking-tight">Soothe Yarn</h4>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              We compile personalized organic crochet gifting ideas based on age groups, budget filters, occasions, and favorite aesthetics. Stitching sustainable delight, one magic circle loop at a time.
            </p>
            <div className="flex items-center space-x-4 text-xs font-mono">
              <button onClick={() => setAdminOpen(true)} className="hover:text-pink-400 transition-colors">
                🔐 Workshop Admin Access
              </button>
              <span>•</span>
              <button onClick={() => setAccountOpen(true)} className="hover:text-pink-400 transition-colors">
                📥 Order Tracking Portal
              </button>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-xs font-bold text-white tracking-widest font-mono uppercase">QUICK CORNERS</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors">
                  ✦ Dynamic Catalogue Shop
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('quiz')} className="hover:text-white transition-colors">
                  ✦ Configure smart AI Quiz
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('builder')} className="hover:text-white transition-colors">
                  ✦ Direct custom skeins builder
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('gallery')} className="hover:text-white transition-colors">
                  ✦ Pinterest Style Inspirationcollage
                </button>
              </li>
            </ul>
          </div>

          {/* Licensing and certifications */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-xs font-bold text-white tracking-widest font-mono uppercase">SAFETY & DESIGN LAWS</h5>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span className="text-[11px] leading-tight text-zinc-400">
                  Dual-locked child-safe premium safety eyes on all toys and amigurumi plushies. Verified for toddlers under 3.
                </span>
              </div>

              <div className="flex items-start space-x-2">
                <HelpCircle className="w-4 h-4 text-pink-400 mt-0.5 flex-shrink-0" />
                <span className="text-[11px] leading-tight text-zinc-400">
                  Organic vegetable oil wash finishes on standard sanding ring rattles.
                </span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-zinc-500 pt-2 border-t border-zinc-800">
              © 2026 Soothe Yarn India • Built with Google AI Studio. Powered by Antigravity Agent.
            </p>
          </div>

        </div>
      </footer>

      {/* FLOATING AI CHATBOT HOOK */}
      <Chatbot />

      {/* OVERLAY DIALOGS & SLIDERS */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddOrder={handleAddOrder}
          onAddToWishlist={handleAddToWishlist}
          wishlist={account.wishlist}
        />
      )}

      {accountOpen && (
        <AccountDrawer
          onClose={() => setAccountOpen(false)}
          account={account}
          products={products}
          onRemoveWishlist={handleAddToWishlist}
          onSelectProduct={handleSelectProduct}
          onClearHistory={() => setAccount(prev => ({ ...prev, recentViews: [] }))}
        />
      )}

      {adminOpen && (
        <AdminPanel
          onClose={() => setAdminOpen(false)}
          products={products}
          onAddProduct={handleAddProduct}
          onUpdateProductPrice={handleUpdateProductPrice}
          orders={account.orders}
          onUpdateOrderStatus={handleUpdateOrderStatus}
        />
      )}

    </div>
  );
}
