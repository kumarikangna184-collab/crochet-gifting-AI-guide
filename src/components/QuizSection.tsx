import { useState } from 'react';
import { QuizInput, AIRecommendation, Order } from '../types';
import { Sparkles, ArrowRight, ArrowLeft, Heart, Sparkle, RotateCcw, Box, Smile, Info, CheckCircle } from 'lucide-react';

interface QuizSectionProps {
  onAddOrder: (order: Order) => void;
  onSaveRecommendation: (query: QuizInput, recs: AIRecommendation[]) => void;
  onAddToWishlist: (pId: string) => void;
  wishlist: string[];
}

const PRESET_QUERIES = [
  {
    label: "Suggested Warm Bouquet",
    text: "Anniversary crochet bouquet ideas",
    config: {
      ageGroup: 'adults',
      occasion: 'anniversary',
      budget: 1500,
      relationship: 'spouse',
      aesthetic: 'korean_minimalist',
      colors: ['Blush Pink', 'Cream'],
      giftType: 'bouquet'
    }
  },
  {
    label: "Under ₹1000 Romantic",
    text: "Suggest romantic crochet gifts under ₹1000",
    config: {
      ageGroup: 'teens',
      occasion: 'valentines',
      budget: 900,
      relationship: 'girlfriend',
      aesthetic: 'pastel_sweet',
      colors: ['Blush Pink', 'Lilac Lavender'],
      giftType: 'plushie'
    }
  },
  {
    label: "6-Year-Old Cute Toy",
    text: "Cute crochet gifts for a 6-year-old girl",
    config: {
      ageGroup: 'kids',
      occasion: 'birthday',
      relationship: 'friend',
      budget: 750,
      aesthetic: 'kawaii',
      colors: ['Marigold Yellow', 'Warm Cream'],
      giftType: 'plushie'
    }
  }
];

const STITCH_PHASES = [
  "Threading the organic bamboo yarn...",
  "Stitching the amigurumi magic circle...",
  "Increasing stitch clusters for chubby cheeks...",
  "Safe back-locking the premium safety glass eyes...",
  "Embroidering tiny rosy blush details...",
  "Wrapping in Pinterest pastel tissue wraps...",
  "Sprinkling scent of lavender mist & magic... Done!"
];

export default function QuizSection({
  onAddOrder,
  onSaveRecommendation,
  onAddToWishlist,
  wishlist
}: QuizSectionProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingPhaseIndex, setLoadingPhaseIndex] = useState(0);
  const [quizInput, setQuizInput] = useState<QuizInput>({
    ageGroup: 'adults',
    occasion: 'birthday',
    budget: 1000,
    relationship: 'friend',
    aesthetic: 'korean_minimalist',
    colors: ['Blush Pink', 'Warm Cream'],
    giftType: 'any'
  });

  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [currentSaved, setCurrentSaved] = useState(false);
  const [orderedIndexes, setOrderedIndexes] = useState<number[]>([]);

  // Stepper handlers
  const handleNext = () => setStep(prev => Math.min(prev + 1, 4));
  const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSelectField = (field: keyof QuizInput, value: any) => {
    setQuizInput(prev => ({ ...prev, [field]: value }));
  };

  const handleSelectColor = (color: string) => {
    setQuizInput(prev => {
      const active = prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color];
      return { ...prev, colors: active };
    });
  };

  const runPresetQuery = (pQuery: typeof PRESET_QUERIES[0]) => {
    setQuizInput(pQuery.config as QuizInput);
    triggerAIRecommend(pQuery.config as QuizInput);
  };

  const triggerAIRecommend = async (customInput?: QuizInput) => {
    setLoading(true);
    setRecommendations([]);
    setCurrentSaved(false);
    setOrderedIndexes([]);
    setStep(4); // Move straight to output loader

    // Rotate crafting loading texts
    const interval = setInterval(() => {
      setLoadingPhaseIndex(p => (p + 1) % STITCH_PHASES.length);
    }, 1100);

    const activeInput = customInput || quizInput;

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(activeInput)
      });
      const data = await response.json();
      if (data.recommendations) {
        setRecommendations(data.recommendations);
      } else {
        throw new Error("No recommendations found");
      }
    } catch (e) {
      console.error(e);
      // Fail-safe cute default recommendations
      setRecommendations([
        {
          id: 'fail-1',
          title: `Chubby Amigurumi Strawberry Crown ${activeInput.giftType !== 'any' ? activeInput.giftType : 'Plushie'}`,
          description: `A lovely physical keepsake stitched carefully in ${activeInput.colors[0] || 'Blush Pink'} and ${activeInput.colors[1] || 'Cream'}. Adorned with realistic leaves and cute embroidered cheeks.`,
          estimatedCost: Math.min(activeInput.budget, 850),
          difficulty: 'Easy',
          whyItFits: `The custom amigurumi offers emotional luxury that perfectly matches their ${activeInput.relationship} bond on this joyful ${activeInput.occasion}.`,
          diyTips: 'Start with 6 single crochet on a magic ring, increase to 12, keep tension consistent using 2.5mm steel crochet hooks.',
          aestheticTag: activeInput.aesthetic
        },
        {
          id: 'fail-2',
          title: `Cozy ${activeInput.aesthetic} Coasters & Desktop Succulent Set`,
          description: `Realistic pot with safety eyes sprouting tiny soft clover blossoms, and 2 matching circular scalloped petal tea coasters in ${activeInput.colors.join('/')}.`,
          estimatedCost: Math.min(activeInput.budget, 600),
          difficulty: 'Medium',
          whyItFits: `Breathes natural workspace comfort. Hand-styled beautifully with organic yarn.`,
          diyTips: 'Embellish pot borders using contrasting double stitches and light cardboard base inserts.',
          aestheticTag: activeInput.aesthetic
        }
      ]);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const saveToAccount = () => {
    if (currentSaved) return;
    onSaveRecommendation(quizInput, recommendations);
    setCurrentSaved(true);
  };

  const orderCustomCraft = (rec: AIRecommendation, index: number) => {
    if (orderedIndexes.includes(index)) return;
    
    // Convert proposal to a pending order object
    const newOrder: Order = {
      id: `ord-${Date.now()}-${index}`,
      productName: rec.title,
      productImage: 'https://images.unsplash.com/photo-1608170825938-a8ea0305d46c?q=80&w=350&auto=format&fit=crop', // default cozy mock
      price: rec.estimatedCost,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Received',
      trackingNumber: `KORYARN-${Math.floor(100000 + Math.random() * 900000)}`,
      customization: {
        primaryColor: quizInput.colors[0] || 'Blush Pink',
        accentColor: quizInput.colors[1] || 'Warm Cream',
        embroideryName: 'For my love',
        specialNote: rec.whyItFits
      }
    };

    onAddOrder(newOrder);
    setOrderedIndexes(prev => [...prev, index]);
  };

  return (
    <div className="py-10 max-w-4xl mx-auto px-4" id="ai-gift-survey-section">
      
      {/* Intro Greetings with suggests */}
      <div className="text-center mb-10">
        <span className="px-3.5 py-1.5 bg-pink-100/50 border border-pink-200/50 rounded-full text-pink-600 text-xs font-semibold tracking-wider font-display inline-flex items-center space-x-1">
          <Sparkle className="w-3 h-3 text-pink-500 fill-pink-300 animate-spin" />
          <span>PORTAL OF HANDMADE PROPOSALS</span>
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-800 mt-3 tracking-tight">
          Find the Perfect Handmade Gift
        </h2>
        <p className="text-sm text-zinc-500 max-w-xl mx-auto mt-2.5">
          Tell our amigurumi AI guide about the special recipient. We will instantly spin cohesive crochet ideas, color palettes, and stitching instructions.
        </p>

        {/* Suggestion Prompt Chips */}
        <div className="mt-6 flex flex-wrap gap-2.5 justify-center items-center">
          <span className="text-[11px] font-mono font-semibold text-zinc-400">TRENDING PROMPTS:</span>
          {PRESET_QUERIES.map((pq, idx) => (
            <button
              key={idx}
              onClick={() => runPresetQuery(pq)}
              className="text-xs bg-white text-zinc-700 hover:text-pink-600 hover:bg-pink-50 hover:border-pink-200 px-3.5 py-1.5 rounded-full border border-zinc-200/60 shadow-sm transition-all flex items-center space-x-1"
            >
              <span>{pq.text}</span>
              <Sparkles className="w-2.5 h-2.5 text-amber-400 fill-amber-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Stepper Container */}
      {step < 4 && !loading ? (
        <div className="bg-cream rounded-3xl border border-pink-100/60 shadow-xl p-6 sm:p-10 transition-all">
          
          {/* Timeline Node indicators */}
          <div className="flex items-center justify-between mb-8 max-w-md mx-auto relative px-10">
            <div className="absolute top-[15px] left-10 right-10 h-0.5 bg-pink-100/80 -z-0" />
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-display text-xs font-bold transition-all ${
                  step === num
                    ? 'bg-pink-500 text-white shadow-md ring-4 ring-pink-100'
                    : step > num
                    ? 'bg-emerald-500 text-white ring-4 ring-emerald-50'
                    : 'bg-zinc-100 text-zinc-400 border border-zinc-200'
                }`}
              >
                {step > num ? '✓' : num}
              </div>
            ))}
          </div>

          {/* Form Step Contents */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-display font-semibold text-lg text-zinc-800 text-center flex items-center justify-center space-x-1.5">
                <span>Who is receiving this cozy token?</span>
              </h3>
              
              {/* Age Groups Row */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-450 tracking-wider font-mono">AGE CATEGORY</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'kids', label: 'Kids', icon: '👶', desc: 'Ages 0 to 12' },
                    { id: 'teens', label: 'Teens', icon: '🎨', desc: 'Ages 13 to 19' },
                    { id: 'adults', label: 'Adults', icon: '☕', desc: 'Ages 20 to 59' },
                    { id: 'elderly', label: 'Elderly', icon: '👵', desc: 'Golden years' }
                  ].map((age) => (
                    <button
                      key={age.id}
                      onClick={() => handleSelectField('ageGroup', age.id)}
                      className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between h-28 ${
                        quizInput.ageGroup === age.id
                          ? 'bg-pink-50/50 border-pink-400 ring-2 ring-pink-100/50 shadow-sm'
                          : 'bg-white hover:bg-zinc-50/60 border-zinc-200/60'
                      }`}
                    >
                      <span className="text-2xl">{age.icon}</span>
                      <div>
                        <h4 className="font-display font-bold text-sm text-zinc-800 leading-tight">{age.label}</h4>
                        <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{age.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Relationship Grid */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-450 tracking-wider font-mono">RELATIONSHIP BOND</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'friend', label: 'Friend' },
                    { id: 'girlfriend', label: 'Girlfriend' },
                    { id: 'boyfriend', label: 'Boyfriend' },
                    { id: 'parents', label: 'Parents' },
                    { id: 'grandparents', label: 'Grandparents' },
                    { id: 'colleague', label: 'Colleague' },
                    { id: 'spouse', label: 'Spouse' },
                    { id: 'other', label: 'Companion' }
                  ].map((rel) => (
                    <button
                      key={rel.id}
                      onClick={() => handleSelectField('relationship', rel.id)}
                      className={`px-4 py-2 text-xs rounded-full border transition-all ${
                        quizInput.relationship === rel.id
                          ? 'bg-pink-500 text-white border-pink-500 font-semibold'
                          : 'bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-650'
                      }`}
                    >
                      {rel.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: OCCASION & STYLE */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-display font-semibold text-lg text-zinc-800 text-center">
                Unfolding the Special Backdrop
              </h3>

              {/* Occasions Row */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-450 tracking-wider font-mono">CELEBRATED OCCASION</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                  {[
                    { id: 'birthday', label: '🎂 Sweet Birthday' },
                    { id: 'anniversary', label: '💐 Love Anniversary' },
                    { id: 'wedding', label: '💍 Dream Wedding' },
                    { id: 'baby_shower', label: '🍼 Baby Shower' },
                    { id: 'valentines', label: '💖 Valentine’s Date' },
                    { id: 'friendship_day', label: '🌻 Friendship Bond' },
                    { id: 'festival', label: '🏮 Grand Festival' },
                    { id: 'farewell', label: '✈️ Cozy Farewell' },
                  ].map((occ) => (
                    <button
                      key={occ.id}
                      onClick={() => handleSelectField('occasion', occ.id)}
                      className={`p-3 text-xs text-left rounded-xl border transition-all font-semibold ${
                        quizInput.occasion === occ.id
                          ? 'bg-pink-500 text-white border-pink-500'
                          : 'bg-white hover:bg-zinc-50 border-zinc-200/65 text-zinc-700'
                      }`}
                    >
                      {occ.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Aesthetic Atmosphere */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-450 tracking-wider font-mono font-sans">AESTHETIC VIBE</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { id: 'cottagecore', label: 'Cottagecore', desc: 'Deeply earthy' },
                    { id: 'korean_minimalist', label: 'Seoul Minimal', desc: 'Airy & classy' },
                    { id: 'kawaii', label: 'Kawaii Pastel', desc: 'Cute chubby' },
                    { id: 'vintage', label: 'Vintage Lace', desc: 'Aged heritage' },
                    { id: 'pastel_sweet', label: 'Sweet Candy', desc: 'Muted cream' }
                  ].map((aest) => (
                    <button
                      key={aest.id}
                      onClick={() => handleSelectField('aesthetic', aest.id)}
                      className={`p-3 text-center rounded-xl border transition-all flex flex-col justify-center ${
                        quizInput.aesthetic === aest.id
                          ? 'bg-pink-50 border-pink-400 ring-1 ring-pink-100'
                          : 'bg-white hover:bg-zinc-50 border-zinc-200'
                      }`}
                    >
                      <span className="font-display font-semibold text-xs text-zinc-800">{aest.label}</span>
                      <span className="text-[9px] text-zinc-400 font-mono mt-0.5 leading-none">{aest.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: TYPE, COLORS & BUDGET */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-display font-semibold text-lg text-zinc-800 text-center">
                Fibers, Tones and Budgets
              </h3>

              {/* Gift Types Grid */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-450 tracking-wider font-mono">DESIRED SHIELD TYPE</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {[
                    { id: 'any', label: 'Surprise Me', icon: '🎁' },
                    { id: 'bouquet', label: 'Bouquet', icon: '💐' },
                    { id: 'plushie', label: 'Plushie', icon: '🧸' },
                    { id: 'keychain', label: 'Keychain', icon: '🔑' },
                    { id: 'decor', label: 'Home Décor', icon: '🪴' },
                    { id: 'wearable', label: 'Wearable', icon: '🧣' }
                  ].map((gt) => (
                    <button
                      key={gt.id}
                      onClick={() => handleSelectField('giftType', gt.id)}
                      className={`p-2 rounded-xl text-center border transition-all flex flex-col items-center justify-center ${
                        quizInput.giftType === gt.id
                          ? 'bg-pink-50 border-pink-400'
                          : 'bg-white hover:bg-zinc-50 border-zinc-200'
                      }`}
                    >
                      <span className="text-xl">{gt.icon}</span>
                      <span className="text-[10px] font-bold text-zinc-700 mt-1">{gt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Swatch Selector */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-zinc-440 tracking-wider font-mono">COLOR PALETTES (SELECT 1-3)</label>
                  <span className="text-[10px] text-zinc-400 font-medium">Selected: {quizInput.colors.join(', ')}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { name: 'Blush Pink', hex: '#FBCFE8' },
                    { name: 'Lilac Lavender', hex: '#E9D5FF' },
                    { name: 'Sage Green', hex: '#A7F3D0' },
                    { name: 'Warm Cream', hex: '#FEF3C7' },
                    { name: 'Chalk White', hex: '#F4F4F5' },
                    { name: 'Mustard Yellow', hex: '#FDE047' },
                    { name: 'Cocoa Brown', hex: '#D6D3D1' },
                    { name: 'Mist Blue', hex: '#BAE6FD' }
                  ].map((color) => {
                    const active = quizInput.colors.includes(color.name);
                    return (
                      <button
                        key={color.name}
                        onClick={() => handleSelectColor(color.name)}
                        className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border text-xs transition-all ${
                          active
                            ? 'bg-pink-50/50 border-pink-400 font-semibold ring-1 ring-pink-100'
                            : 'bg-white hover:bg-zinc-50 border-zinc-250 text-zinc-700'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shadow-inner border border-zinc-300"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget Slider Slider */}
              <div className="space-y-2 bg-zinc-50 rounded-2xl p-4 border border-zinc-200/55">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-zinc-450 tracking-wider font-mono">MAX BUDGET FILTER</label>
                  <span className="text-sm font-bold text-pink-600 font-mono">₹{quizInput.budget} INR</span>
                </div>
                <input
                  type="range"
                  min="250"
                  max="3000"
                  step="50"
                  value={quizInput.budget}
                  onChange={(e) => handleSelectField('budget', parseInt(e.target.value))}
                  className="w-full accent-pink-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>₹250</span>
                  <span>₹1,000</span>
                  <span>₹2,000</span>
                  <span>₹3,000</span>
                </div>
              </div>

            </div>
          )}

          {/* Stepper Buttons Row */}
          <div className="flex items-center justify-between mt-10 border-t border-pink-55/70 pt-6">
            <button
              onClick={handlePrev}
              disabled={step === 1}
              className={`flex items-center space-x-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-all ${
                step === 1 ? 'text-zinc-300 pointer-events-none' : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-150'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            {step < 3 ? (
              <button
                onClick={handleNext}
                className="bg-zinc-800 hover:bg-zinc-900 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all flex items-center space-x-1.5 shadow-md"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => triggerAIRecommend()}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-sm px-6 py-3 rounded-2xl transition-all flex items-center space-x-2 shadow-lg shadow-pink-100 animate-pulse"
                id="generate-recs-btn"
              >
                <Sparkles className="w-4 h-4 text-amber-200 fill-white" />
                <span>Spin AI Gifting Magic ✨</span>
              </button>
            )}
          </div>

        </div>
      ) : null}

      {/* STITCH LOADING CARD STATE */}
      {loading && (
        <div className="bg-cream rounded-3xl border border-pink-100 shadow-xl p-12 text-center max-w-lg mx-auto animate-fade-in">
          <div className="relative inline-flex items-center justify-center w-24 h-24 bg-pink-50 rounded-full mb-6">
            <span className="text-4xl animate-spin inline-block">🧶</span>
            <div className="absolute top-1 right-1 w-6 h-6 bg-pink-100 rounded-full text-xs flex items-center justify-center animate-bounce">
              ✨
            </div>
          </div>
          <h3 className="font-display font-bold text-lg text-zinc-800">
            Soothe Yarn Stitch Helper is working...
          </h3>
          <p className="text-xs text-zinc-400 mt-2 font-mono">
            Running smart Gemini parameters
          </p>

          {/* Staggered text log */}
          <div className="mt-8 bg-zinc-50 p-4 rounded-2xl border border-zinc-200/50 shadow-inner">
            <p className="text-xs font-mono font-medium text-pink-600 animate-pulse">
              ➔ {STITCH_PHASES[loadingPhaseIndex]}
            </p>
          </div>
        </div>
      )}

      {/* QUIZ RECOMMENDATIONS ANSWER STATE */}
      {!loading && step === 4 && recommendations.length > 0 && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Output Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-zinc-55 border border-zinc-200/60 p-4 rounded-2xl gap-3">
            <div className="text-left">
              <p className="text-xs text-zinc-450 font-mono font-semibold uppercase tracking-wider">GENERATION SUMMARY</p>
              <h4 className="text-sm font-semibold text-zinc-800">
                Found {recommendations.length} curated handmade ideas under ₹{quizInput.budget} for your {quizInput.relationship} as {quizInput.aesthetic}!
              </h4>
            </div>
            
            <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
              <button
                onClick={saveToAccount}
                disabled={currentSaved}
                className={`text-xs px-4 py-2 font-semibold rounded-xl border transition-all ${
                  currentSaved 
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-200 pointer-events-none'
                    : 'bg-white hover:bg-zinc-50 text-zinc-700 border-zinc-200 shadow-sm'
                }`}
              >
                {currentSaved ? '✓ Saved recommendations' : '💾 Save recommendations sheet'}
              </button>

              <button
                onClick={() => { setStep(1); setRecommendations([]); }}
                className="p-2 bg-white text-zinc-500 hover:text-pink-500 border border-zinc-200 rounded-xl transition-all"
                title="Restart Survey"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {recommendations.map((rec, index) => {
              const isOrdered = orderedIndexes.includes(index);
              return (
                <div
                  key={index}
                  className="bg-white rounded-3xl border border-pink-100/70 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 space-y-4">
                    {/* Header tags */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-amber-50 text-amber-600 border border-amber-200 font-mono px-2 py-0.5 rounded-full font-bold uppercase">
                        {rec.aestheticTag}
                      </span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        rec.difficulty === 'Easy' 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          : rec.difficulty === 'Medium'
                          ? 'bg-amber-50 text-amber-600 border border-amber-100'
                          : 'bg-rose-50 text-rose-600 border border-rose-100'
                      }`}>
                        {rec.difficulty} Skill
                      </span>
                    </div>

                    {/* Proposal Title */}
                    <h4 className="font-display font-bold text-lg text-zinc-800 leading-tight">
                      {rec.title}
                    </h4>

                    {/* Proposal Cost */}
                    <div className="flex items-baseline space-x-1 font-mono text-pink-600 font-bold">
                      <span className="text-xl">₹{rec.estimatedCost}</span>
                      <span className="text-[10px] text-zinc-400 font-normal font-sans">Est. artisan cost</span>
                    </div>

                    {/* Proposal description */}
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      {rec.description}
                    </p>

                    {/* Why this matches section */}
                    <div className="bg-pink-50/50 rounded-2xl p-3 border border-pink-100/30 text-[11px] text-zinc-650 space-y-1">
                      <div className="flex items-center space-x-1 font-semibold text-pink-700">
                        <Smile className="w-3.5 h-3.5" />
                        <span>Why They’ll Love It:</span>
                      </div>
                      <p className="italic text-zinc-500 leading-normal">{rec.whyItFits}</p>
                    </div>

                    {/* DIY Crafter instructions */}
                    <div className="bg-zinc-50 rounded-2xl p-3 border border-zinc-200/50 text-[11px] text-zinc-600 space-y-1">
                      <div className="flex items-center space-x-1 font-mono font-semibold text-zinc-700">
                        <Info className="w-3.5 h-3.5" />
                        <span>DIY Crafting Patterns Instructions:</span>
                      </div>
                      <p className="font-mono text-[10px] text-zinc-500 leading-normal">{rec.diyTips}</p>
                    </div>

                  </div>

                  {/* Core Actions bar */}
                  <div className="bg-zinc-50 p-4 border-t border-zinc-150 flex items-center space-x-2">
                    <button
                      onClick={() => orderCustomCraft(rec, index)}
                      disabled={isOrdered}
                      className={`flex-1 font-display font-semibold text-xs py-2.5 px-3 rounded-xl shadow-sm transition-all text-center flex items-center justify-center space-x-1.5 ${
                        isOrdered
                          ? 'bg-emerald-500 text-white pointer-events-none'
                          : 'bg-zinc-800 hover:bg-zinc-900 text-white'
                      }`}
                    >
                      {isOrdered ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Pre-ordered Custom craft!</span>
                        </>
                      ) : (
                        <>
                          <Box className="w-3.5 h-3.5" />
                          <span>Pre-order custom craft</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => onAddToWishlist(rec.title)}
                      className="p-2.5 bg-white hover:bg-pink-50 text-zinc-400 hover:text-pink-500 border border-zinc-200 rounded-xl transition-all"
                      title="Add to Wishlist"
                    >
                      <Heart className={`w-4 h-4 ${wishlist.includes(rec.title) ? 'fill-pink-500 text-pink-500' : ''}`} />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}
