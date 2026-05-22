import React, { useState, FormEvent } from 'react';
import { Product, Order } from '../types';
import { BarChart3, Package, Settings, Plus, Layers, TrendingUp, DollarSign, Users, Scissors, Save, Check } from 'lucide-react';

interface AdminPanelProps {
  onClose: () => void;
  products: Product[];
  onAddProduct: (p: Product) => void;
  onUpdateProductPrice: (id: string, price: number) => void;
  orders: Order[];
  onUpdateOrderStatus: (id: string, status: Order['status']) => void;
}

export default function AdminPanel({
  onClose,
  products,
  onAddProduct,
  onUpdateProductPrice,
  orders,
  onUpdateOrderStatus
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders'>('analytics');
  
  // Custom Product Creation Form states
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState(699);
  const [newCategory, setNewCategory] = useState('plushies');
  const [newStory, setNewStory] = useState('Woven with tight loop techniques during quiet afternoons.');
  const [added, setAdded] = useState(false);

  // Computed counters
  const totalRevenue = orders.reduce((sum, o) => sum + o.price, 0) + 12450; // add baseline baseline
  const activeOrdersCount = orders.length;
  const popularCategory = 'Cozy Bouquets';

  // Analytics Chart Data calculations
  const chartData = [
    { name: 'Bouquets', sales: 4800, color: '#FDA4AF' }, // Pink
    { name: 'Plushies', sales: 3600, color: '#A7F3D0' }, // Sage
    { name: 'Decor', sales: 2400, color: '#FEF3C7' },    // Yellow
    { name: 'Customs', sales: 1600, color: '#D8B4FE' }   // Lavender
  ];

  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newItem: Product = {
      id: `custom-prod-${Date.now()}`,
      name: `Artisan ${newTitle}`,
      tagline: 'Crafted on demand by our core design studio',
      description: 'Elegant amigurumi structure built with zero-split premium Turkish cotton twines.',
      category: newCategory,
      price: newPrice,
      rating: 4.8,
      reviewsCount: 1,
      image: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=350&auto=format&fit=crop', // beautiful mock amigurumi
      estimatedDeliveryDays: 5,
      handmadeStory: newStory,
      difficultyScale: 'Intermediate',
      materials: ['Swedish Organic Bamboo Yarn', 'Recyclable Cloud Fiber', 'Dual-Locked Safety Eyes'],
      dimensions: '15cm Height x 10cm Width',
      careInstructions: 'Spot cleaning only using mild detergent.',
      occasions: ['birthday', 'festival'],
      relationships: ['friend', 'colleague'],
      ages: ['teens', 'adults'],
      colors: ['Blush Pink', 'Lilac Lavender', 'Warm Cream'],
      customizable: true
    };

    onAddProduct(newItem);
    setNewTitle('');
    setNewPrice(699);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
      
      {/* Container */}
      <div className="bg-white rounded-3xl border border-pink-100 max-w-4xl w-full h-[600px] flex flex-col justify-between overflow-hidden shadow-2xl relative my-8 animate-fade-in text-left">
        
        {/* Header toolbar */}
        <div className="bg-[#FAF7F2] border-b border-zinc-150 p-5 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <span className="p-2 bg-pink-100 text-pink-500 rounded-xl">
              <Settings className="w-5 h-5" />
            </span>
            <div>
              <h4 className="font-display font-bold text-base text-zinc-800">Admin Crochet Workroom</h4>
              <p className="text-[10px] text-zinc-400 font-mono">Manage Orders & Monitor Weaving Statistics</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-700 font-bold p-1 bg-white border rounded-xl transition-all"
          >
            ✕
          </button>
        </div>

        {/* Outer Tabs row */}
        <div className="bg-zinc-50 border-b flex px-5 text-xs font-semibold scrollbar-none overflow-x-auto space-x-4">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-3.5 border-b-2 transition-all flex items-center space-x-1.5 ${
              activeTab === 'analytics' ? 'border-pink-550 text-pink-600 border-pink-500 font-bold' : 'border-transparent text-zinc-500'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Core Analytics & Charts</span>
          </button>
          
          <button
            onClick={() => setActiveTab('products')}
            className={`py-3.5 border-b-2 transition-all flex items-center space-x-1.5 ${
              activeTab === 'products' ? 'border-pink-550 text-pink-600 border-pink-500 font-bold' : 'border-transparent text-zinc-500'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>List New Crochet Craft</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3.5 border-b-2 transition-all flex items-center space-x-1.5 ${
              activeTab === 'orders' ? 'border-pink-550 text-pink-600 border-pink-500 font-bold' : 'border-transparent text-zinc-500'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Active Orders Workspace</span>
          </button>
        </div>

        {/* Tab content bodies */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          
          {/* TAB 1: CUSTOM ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6 animate-fade-in">
              {/* Stat Boxes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-pink-50/25 border border-pink-100 p-4 rounded-2xl">
                  <div className="flex items-center justify-between text-pink-500 mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-[10px] text-zinc-400 font-mono">REVENUE</span>
                  </div>
                  <h5 className="font-mono text-xl font-bold text-zinc-800">₹{totalRevenue}</h5>
                  <span className="text-[9px] text-emerald-500 font-medium font-mono">▲ 16.4% this week</span>
                </div>

                <div className="bg-emerald-50/25 border border-emerald-100 p-4 rounded-2xl">
                  <div className="flex items-center justify-between text-emerald-500 mb-1">
                    <Package className="w-4 h-4" />
                    <span className="text-[10px] text-zinc-400 font-mono">ORDERS PLACED</span>
                  </div>
                  <h5 className="font-mono text-xl font-bold text-zinc-800">{activeOrdersCount} logs</h5>
                  <span className="text-[9px] text-amber-500 font-medium font-mono">⏱️ Live queue reactive</span>
                </div>

                <div className="bg-amber-50/25 border border-amber-100 p-4 rounded-2xl col-span-2">
                  <div className="flex items-center justify-between text-amber-500 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-[10px] text-zinc-400 font-mono">BOUQUET PREFERENCE STATE</span>
                  </div>
                  <h5 className="font-display font-bold text-sm text-zinc-800 mt-1">
                    Lavender & Blush Tulip Bouquet leads
                  </h5>
                  <span className="text-[9px] text-zinc-400 font-mono">Highest conversion on valentines/anniversaries</span>
                </div>
              </div>

              {/* Handcrafted Stitches Weaving Analytics Chart */}
              <div className="bg-zinc-50 border p-5 rounded-2xl">
                <h5 className="text-[11px] font-mono font-bold text-zinc-400 mb-4 tracking-wider uppercase">
                  SALES VOLUME BY CROCHET TYPE (HAND-WOVEN GRAPH)
                </h5>
                
                {/* SVG/CSS based visual analytics chart */}
                <div className="space-y-4">
                  {chartData.map((bar, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-medium text-zinc-650">
                        <span>{bar.name}</span>
                        <span className="font-mono font-bold">₹{bar.sales} INR</span>
                      </div>
                      
                      {/* Responsive Weaving loop indicator row */}
                      <div className="h-6 bg-zinc-200/50 rounded-full overflow-hidden relative border border-zinc-200 shadow-inner">
                        <div
                          className="h-full rounded-full transition-all duration-1000 relative flex items-center justify-end pr-3 font-mono font-bold text-[10px] text-zinc-700"
                          style={{
                            width: `${(bar.sales / 6000) * 100}%`,
                            backgroundColor: bar.color
                          }}
                        >
                          {/* Inside patterned loops circles represents stitches */}
                          <div className="absolute inset-0 opacity-15 overflow-hidden flex items-center">
                            {Array.from({ length: 40 }).map((_, stIdx) => (
                              <span key={stIdx} className="text-[8px] mx-0.5">○</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <p className="text-[9px] font-mono text-zinc-400 text-center mt-4">
                  Stitches pattern tracks estimated artisan hours allocated per category
                </p>
              </div>

            </div>
          )}

          {/* TAB 2: REGISTER NEW PRODUCT */}
          {activeTab === 'products' && (
            <div className="animate-fade-in max-w-xl mx-auto">
              <form onSubmit={handleCreateProduct} className="space-y-4">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">CRAFT TITLE ACCENT</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chubby Honeybee Amigurumi"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-pink-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">PRICE (INR)</label>
                    <input
                      type="number"
                      required
                      min={100}
                      max={5000}
                      value={newPrice}
                      onChange={(e) => setNewPrice(parseInt(e.target.value))}
                      className="w-full border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-pink-300"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">WEAVING CATEGORY</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                    >
                      <option value="bouquets">💐 Bouquets Collection</option>
                      <option value="plushies">🧸 Cozy Plushies</option>
                      <option value="decor">🪴 Accent Décor</option>
                      <option value="keychains">🔑 Keychains</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-zinc-450 tracking-wider font-mono">HANDMADE STORY TELLING NARRATION</label>
                  <textarea
                    rows={3}
                    value={newStory}
                    onChange={(e) => setNewStory(e.target.value)}
                    className="w-full border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-pink-300 placeholder:text-zinc-400"
                    placeholder="Describe how many threads and hours went into the loops..."
                  />
                </div>

                {added && (
                  <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl text-[10px] text-emerald-700 font-semibold text-center flex items-center justify-center space-x-1">
                    <Check className="w-4 h-4" />
                    <span>New Crochet Catalog Entry Successfully Registered!</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-zinc-800 hover:bg-zinc-900 text-white font-bold text-xs py-3 rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>List Crochet Work into Active Catalog</span>
                </button>

              </form>
            </div>
          )}

          {/* TAB 3: ACTIVE ORDERS AND LOGISTICS PROGRESS */}
          {activeTab === 'orders' && (
            <div className="space-y-4 animate-fade-in">
              <h5 className="text-[10px] font-mono font-bold text-zinc-400 mb-2 tracking-wider">
                ACTIVE PIPELINE LOGISTICS (TOTAL: {orders.length})
              </h5>

              {orders.length === 0 ? (
                <div className="border border-dashed border-zinc-200 rounded-2xl p-8 bg-zinc-50/50 text-center text-zinc-450 text-xs">
                  No active orders in the manufacturing queue yet. Customers custom builders will appear here in real-time.
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-zinc-200 rounded-2xl p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans shadow-xs">
                      
                      {/* Product image info */}
                      <div className="flex items-center space-x-3 text-left">
                        <img
                          src={order.productImage}
                          alt={order.productName}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-lg object-cover border"
                        />
                        <div>
                          <h6 className="font-display font-medium text-xs text-zinc-800 leading-tight">
                            {order.productName}
                          </h6>
                          <div className="text-[9px] text-zinc-400 font-mono mt-0.5">
                            ID: {order.id} • Cost: ₹{order.price}
                          </div>
                        </div>
                      </div>

                      {/* Dropdown status modifier */}
                      <div className="flex items-center space-x-2.5">
                        <span className="text-[10px] text-zinc-400 font-mono uppercase">FLOW STATE:</span>
                        <select
                          value={order.status}
                          onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as any)}
                          className={`border rounded-lg p-1.5 text-xs font-semibold focus:outline-none ${
                            order.status === 'Delivered' 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-pink-50 text-pink-700 border-pink-200'
                          }`}
                        >
                          <option value="Received">📥 Received info</option>
                          <option value="Designing">🎨 Designing sketch</option>
                          <option value="Crocheting">🧶 Crocheting yarn</option>
                          <option value="Quality Check">🔬 Quality Checked</option>
                          <option value="Shipped">🚚 Shipped package</option>
                          <option value="Delivered">🏡 Delivered cozy</option>
                        </select>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer info bar */}
        <div className="bg-[#FAF7F2] p-4.5 border-t border-zinc-150 text-center font-mono text-[9px] text-zinc-400">
          Secure amigurumi admin gateway active. Handcrafted with high tension.
        </div>

      </div>

    </div>
  );
}
