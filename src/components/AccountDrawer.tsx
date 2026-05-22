import { UserAccount, Product, QuizInput, AIRecommendation } from '../types';
import { Heart, Box, X, Clock, ExternalLink, RefreshCw, ClipboardList, Sparkles } from 'lucide-react';

interface AccountDrawerProps {
  onClose: () => void;
  account: UserAccount;
  products: Product[];
  onRemoveWishlist: (pId: string) => void;
  onSelectProduct: (p: Product) => void;
  onClearHistory: () => void;
}

export default function AccountDrawer({
  onClose,
  account,
  products,
  onRemoveWishlist,
  onSelectProduct,
  onClearHistory
}: AccountDrawerProps) {
  
  // Map wishlist strings to actual products
  const wishlistItems = products.filter(p => account.wishlist.includes(p.id))
    .concat(account.wishlist.filter(id => !products.map(p=>p.id).includes(id)).map(title => ({
      id: title,
      name: title,
      price: 850,
      image: 'https://images.unsplash.com/photo-1559251606-c623743a6d76?q=80&w=250&auto=format&fit=crop',
      tagline: 'Proposal matching your aesthetic preferences',
      category: 'amigurumi'
    }) as any));

  // Map recently viewed strings to actual products
  const recentViews = products.filter(p => account.recentViews.includes(p.id));

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex justify-end z-50 p-0" id="account-drawer-board animate-fade-in">
      
      {/* Background closer latch click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Body panel */}
      <div className="bg-white border-l border-zinc-200/50 w-full max-w-lg h-full flex flex-col justify-between overflow-hidden relative shadow-2xl z-10 text-left">
        
        {/* Header */}
        <div className="bg-[#FAF7F2] border-b border-zinc-150 p-5 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 bg-pink-100 border border-pink-200 rounded-full flex items-center justify-center font-display font-medium text-pink-700">
              K
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-zinc-800 leading-tight">My Cozy Workbasket</h4>
              <p className="text-[10px] text-zinc-400 font-mono">kumarikangna184@gmail.com</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-zinc-400 hover:text-zinc-700 bg-white border rounded-xl transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Contents */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">

          {/* 1. Track Active Orders */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h5 className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider font-mono flex items-center space-x-1">
                <Box className="w-3.5 h-3.5 text-zinc-400" />
                <span>My Crochet Commits</span>
              </h5>
              <span className="text-[10px] font-mono text-pink-500 font-bold">({account.orders.length} active)</span>
            </div>

            {account.orders.length === 0 ? (
              <div className="border border-zinc-200/50 rounded-2xl p-4.5 text-center bg-zinc-50 text-[11px] text-zinc-400">
                You haven't ordered any custom amigurumis yet. Choose a palette in the Builder to start!
              </div>
            ) : (
              <div className="space-y-4">
                {account.orders.map((order) => (
                  <div key={order.id} className="border border-pink-100 rounded-2xl overflow-hidden bg-white shadow-sm">
                    {/* Upper detail block */}
                    <div className="p-4 flex items-center gap-3 bg-[#FFFDF9]">
                      <img
                        src={order.productImage}
                        alt={order.productName}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-lg object-cover border"
                      />
                      <div className="flex-1 text-left">
                        <h6 className="font-display font-bold text-xs text-zinc-800 leading-tight">
                          {order.productName}
                        </h6>
                        <div className="flex justify-between items-center text-[9px] text-zinc-400 font-mono mt-0.5">
                          <span>₹{order.price} • {order.date}</span>
                          <span className="text-pink-500 font-bold">{order.trackingNumber}</span>
                        </div>
                      </div>
                    </div>

                    {/* Cust properties */}
                    {order.customization && (
                      <div className="bg-zinc-50 border-y py-1.5 px-4 text-[9px] text-zinc-500 font-mono flex gap-3">
                        <span>🏷️ Base threads: {order.customization.primaryColor}</span>
                        <span>🧵 Message: "{order.customization.embroideryName}"</span>
                      </div>
                    )}

                    {/* Step Visual tracker */}
                    <div className="p-4 bg-white space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-mono font-semibold">
                        <span className="text-zinc-400">STATUS:</span>
                        <span className="text-pink-600 bg-pink-50/50 px-2 py-0.5 rounded-full border border-pink-100">
                          {order.status}
                        </span>
                      </div>
                      
                      {/* Timeline flow */}
                      <div className="grid grid-cols-4 gap-1 relative pt-2">
                        <div className="absolute top-[14px] left-5 right-5 h-0.5 bg-zinc-150 -z-0" />
                        {[
                          { node: 'Received', done: true },
                          { node: 'Crocheting', done: ['Designing', 'Crocheting', 'Quality Check', 'Shipped', 'Delivered'].includes(order.status) },
                          { node: 'Quality Check', done: ['Quality Check', 'Shipped', 'Delivered'].includes(order.status) },
                          { node: 'Shipped', done: ['Shipped', 'Delivered'].includes(order.status) }
                        ].map((step, idx) => (
                          <div key={idx} className="text-center relative z-10 flex flex-col items-center">
                            <div className={`w-3.5 h-3.5 rounded-full border-2 ${
                              step.done ? 'bg-emerald-500 border-white ring-4 ring-emerald-50' : 'bg-white border-zinc-300'
                            }`} />
                            <span className="text-[8px] font-mono text-zinc-450 mt-1 leading-none">{step.node}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. Saved AI Recommendation proposalsheets */}
          {account.savedRecommendations.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider font-mono flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                <span>Saved AI Survey Proposals</span>
              </h5>
              <div className="space-y-2">
                {account.savedRecommendations.map((sheet) => (
                  <div key={sheet.id} className="border border-zinc-200/60 p-3.5 rounded-2xl text-[11px] bg-[#FAF7F2]/50 hover:bg-[#FAF7F2] transition-colors">
                    <div className="font-semibold text-zinc-800 text-xs flex justify-between">
                      <span>Proposals for: {sheet.query.relationship} ({sheet.query.occasion})</span>
                      <span className="text-[9px] text-zinc-400 font-mono font-normal">{sheet.timestamp}</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 font-mono mt-1">
                      Aesthetic requested: {sheet.query.aesthetic} • Budget: ₹{sheet.query.budget}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {sheet.recommendations.map((rec, rIdx) => (
                        <span key={rIdx} className="bg-white border border-zinc-200 px-2 py-0.5 rounded font-medium text-[10px] text-zinc-700">
                          🌸 {rec.title}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Wishlisted items */}
          <div className="space-y-3">
            <h5 className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider font-mono flex items-center space-x-1">
              <Heart className="w-3.5 h-3.5 text-zinc-400" />
              <span>Skein Wishlist</span>
            </h5>

            {wishlistItems.length === 0 ? (
              <div className="border border-zinc-200/50 rounded-2xl p-4 text-center bg-zinc-50 text-[11px] text-zinc-400">
                You haven't favorited any crochet listings yet. Press Heart on cards!
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {wishlistItems.map((item) => (
                  <div key={item.id} className="bg-white border rounded-2xl p-2 flex gap-2 items-center text-left relative group">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h6 className="text-[11px] font-display font-medium text-zinc-800 truncate">{item.name}</h6>
                      <p className="text-[9px] text-zinc-400 font-mono">₹{item.price}</p>
                    </div>
                    <button
                      onClick={() => onRemoveWishlist(item.id)}
                      className="absolute -top-1 -right-1 hidden group-hover:flex bg-zinc-800 text-white rounded-full w-4.5 h-4.5 items-center justify-center text-[9px] hover:bg-zinc-900 border"
                      title="Remove"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4. Recently viewed */}
          {recentViews.length > 0 && (
            <div className="space-y-3 border-t pt-4">
              <div className="flex justify-between items-center">
                <h5 className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider font-mono flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Recently Viewed Yarns</span>
                </h5>
                <button onClick={onClearHistory} className="text-[9px] font-mono text-zinc-400 hover:text-red-500">
                  Wipe traces
                </button>
              </div>

              <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-none">
                {recentViews.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => { onSelectProduct(item); onClose(); }}
                    className="w-24 flex-shrink-0 cursor-pointer space-y-1 block group"
                  >
                    <div className="w-24 h-16 rounded-xl overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[10px] font-display font-semibold text-zinc-700 truncate block mt-0.5 leading-snug">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer Contact */}
        <div className="border-t border-zinc-150 p-4 bg-zinc-50 text-center text-[10px] text-zinc-400 font-mono">
          Handmade Story Guide v1.2 • Soothe Yarn Korea Co.
        </div>

      </div>

    </div>
  );
}
