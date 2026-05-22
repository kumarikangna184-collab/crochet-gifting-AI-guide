import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { MessageSquare, Send, X, Sparkles, Smile, Scroll, Heart } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Stitch by stitch, warmth is woven! 🧶 I am Soothe Yarn, your cozy amigurumi wizard & gifting coach. Tell me, who are we wrapping in handmade comfort today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    if (!customText) setInputText('');

    const userMessage: ChatMessage = {
      id: `m-user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: messages,
          message: textToSend
        })
      });
      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: `m-ai-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || "A small knot happened! Let’s stitch on with confidence. How else can I help?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: ChatMessage = {
        id: `m-err-${Date.now()}`,
        sender: 'assistant',
        text: "I got a little tangled in my sewing basket! Let's choose the perfect pastel pink and sage accents to bring happiness. Ask me about custom patterns! ✨",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestion = (phrase: string) => {
    handleSendMessage(phrase);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="cozy-ai-wizard-floating-bot">
      
      {/* Floating Trigger Balloon */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-pink-500 hover:bg-pink-600 text-white p-4 rounded-full shadow-2xl flex items-center space-x-2 border-2 border-white hover:scale-105 transition-all text-xs font-bold"
          id="chatbot-trigger-balloon"
        >
          <span className="text-xl animate-bounce">🧶</span>
          <span>Talk with Soothe Yarn</span>
        </button>
      )}

      {/* Main Chatbox Drawer */}
      {isOpen && (
        <div className="bg-white rounded-3xl border border-pink-100 shadow-2xl w-80 sm:w-96 h-[460px] flex flex-col justify-between overflow-hidden animate-fade-in relative">
          
          {/* Header */}
          <div className="bg-pink-50 px-4 py-3.5 border-b border-pink-100/50 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl animate-spin text-pink-500">🧶</span>
              <div className="text-left">
                <div className="flex items-center space-x-1.5">
                  <h4 className="font-display font-semibold text-sm text-zinc-800 leading-tight">Soothe Yarn AI</h4>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                </div>
                <p className="text-[10px] text-zinc-400 font-medium">Warm Amigurumi Coach</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-zinc-400 hover:text-zinc-650 p-1.5 hover:bg-white rounded-full transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Suggestions Shelf */}
          {messages.length === 1 && (
            <div className="bg-zinc-50 border-b border-zinc-150 p-2.5 flex flex-col gap-1.5 text-left">
              <span className="text-[9px] font-mono font-bold text-zinc-400 tracking-wider">CHOOSE A CRAFT INQUIRY:</span>
              <div className="flex flex-wrap gap-1">
                {[
                  "Suggest quick gifts under ₹500",
                  "Explain what a Magic Ring is",
                  "Aesthetic baby shower ideas"
                ].map((sug) => (
                  <button
                    key={sug}
                    onClick={() => handleSuggestion(sug)}
                    className="text-[10px] bg-white text-zinc-700 hover:text-pink-600 border border-zinc-200 hover:border-pink-200 rounded-full px-2.5 py-1 tracking-tight transition-all text-left"
                  >
                    ✦ {sug}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Scrollable Message Box */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-cream">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Left Avatar Icon dummy indicator */}
                  {!isUser && (
                    <div className="w-7 h-7 rounded-full bg-pink-100 flex items-center justify-center font-display text-xs flex-shrink-0 border border-pink-200 shadow-xs">
                      🧸
                    </div>
                  )}

                  {/* Message Bubble container */}
                  <div className="max-w-[75%] space-y-1 text-left">
                    <div className={`p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      isUser
                        ? 'bg-zinc-800 text-white rounded-br-none'
                        : 'bg-white text-zinc-850 border border-pink-100/50 rounded-bl-none'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[8px] text-zinc-400 font-mono block text-right mt-0.5">
                      {msg.timestamp}
                    </span>
                  </div>

                </div>
              );
            })}

            {/* AI Typing loading amigurumi dots */}
            {loading && (
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-7 h-7 rounded-full bg-pink-100 flex items-center justify-center text-xs flex-shrink-0 animate-bounce">
                  🧶
                </div>
                <div className="bg-white border border-pink-100/30 px-3.5 py-2.5 rounded-2xl rounded-bl-none shadow-sm flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-75" />
                  <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-150" />
                  <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Panel container */}
          <div className="p-3 bg-zinc-50 border-t border-zinc-150">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Ask Coach about stitch counts, ideas..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                className="w-full bg-white border border-zinc-200 rounded-full pl-4 pr-11 py-2 text-xs focus:outline-none focus:border-pink-300 placeholder:text-zinc-400 text-zinc-800"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim()}
                className={`absolute right-1 text-white p-2 rounded-full transition-all ${
                  inputText.trim() ? 'bg-pink-500 hover:bg-pink-600 scale-95' : 'bg-zinc-300 pointer-events-none scale-90'
                }`}
              >
                <Send className="w-3 h-3 text-white fill-white" />
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
