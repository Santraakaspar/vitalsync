
import React, { useState, useRef, useEffect } from 'react';
import { Message, Recipe } from '../types';
import { getHealthBotResponse } from '../services/geminiService';
import { GoogleGenAI } from "@google/genai";
import { useLanguage } from '../context/LanguageContext';

interface ChatInterfaceProps {
  onBack: () => void;
}

const MOCK_RECIPE: Recipe = {
  name: 'Mediterranean Chickpea Salad',
  calories: '320 kcal',
  description: 'High fiber, low sugar, and protein-rich',
  prepTime: '15 min',
  gi: 'Low GI Index',
  imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600'
};

const LOADING_MESSAGES = [
  "Gathering the freshest digital ingredients...",
  "Our AI chef is prepping the station...",
  "Simulating the perfect Mediterranean toss...",
  "Rendering cinematic textures of chickpeas...",
  "Final plating in progress...",
];

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: t('botGreeting'),
      timestamp: '11:40 AM'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isVideoGenerating, setIsVideoGenerating] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [generatedVideos, setGeneratedVideos] = useState<Record<string, string>>({});
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isVideoGenerating]);

  useEffect(() => {
    let interval: number;
    if (isVideoGenerating) {
      interval = window.setInterval(() => {
        setLoadingStep(prev => (prev + 1) % LOADING_MESSAGES.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isVideoGenerating]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    const botReplyText = await getHealthBotResponse(inputText, language);
    
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: botReplyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      recipe: inputText.toLowerCase().includes('lunch') || inputText.toLowerCase().includes('recipe') ? MOCK_RECIPE : undefined
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botMsg]);
  };

  const handleGenerateVideo = async (messageId: string, recipe: Recipe) => {
    // Check for API key as per Veo requirements
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      const confirmKey = window.confirm("Video generation requires a paid API key from a billing-enabled project. Open key selector? \n\nDocumentation: ai.google.dev/gemini-api/docs/billing");
      if (confirmKey) {
        await (window as any).aistudio.openSelectKey();
      } else {
        return;
      }
    }

    setIsVideoGenerating(messageId);
    setLoadingStep(0);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: `Cinematic high-quality cooking demonstration of ${recipe.name}. Showing ${recipe.description}. Fresh ingredients, professional kitchen setting, golden hour lighting.`,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await videoResponse.blob();
        const videoUrl = URL.createObjectURL(blob);
        setGeneratedVideos(prev => ({ ...prev, [messageId]: videoUrl }));
      }
    } catch (error: any) {
      console.error("Video Generation Error:", error);
      if (error.message?.includes("Requested entity was not found")) {
        alert("Key configuration error. Please re-select your paid API key.");
        await (window as any).aistudio.openSelectKey();
      } else {
        alert("Video generation encountered an error. Please ensure you have a valid paid project key.");
      }
    } finally {
      setIsVideoGenerating(null);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark h-full relative">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 text-primary">
            <span className="material-icons-round">chevron_left</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-icons-round text-2xl">smart_toy</span>
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <h1 className="text-sm font-extrabold leading-tight">HealthBot</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Dietary Specialist</p>
            </div>
          </div>
        </div>
        <div className="px-3 py-1.5 rounded-full bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
          <span className="material-icons-round text-xs">sync</span>
          Glucose Sync
        </div>
      </header>

      <main ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-6 space-y-6 no-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} gap-2`}>
            {msg.sender === 'bot' && (
              <div className="flex items-end gap-2 max-w-[90%]">
                <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-1">
                  <span className="material-icons-round text-[12px]">smart_toy</span>
                </div>
                <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 px-4 py-3 rounded-3xl rounded-bl-sm shadow-sm">
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            )}
            
            {msg.sender === 'user' && (
              <div className="max-w-[85%] bg-primary text-white px-5 py-3 rounded-3xl rounded-tr-sm shadow-xl shadow-primary/10">
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            )}

            {msg.recipe && (
              <div className="ml-8 mt-2 w-full max-w-[280px] bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-md border border-slate-50 dark:border-slate-700 transition-all duration-500">
                <div className="relative h-44 group">
                  {generatedVideos[msg.id] ? (
                    <video 
                      src={generatedVideos[msg.id]} 
                      className="w-full h-full object-cover" 
                      controls 
                      autoPlay 
                      loop
                    />
                  ) : (
                    <>
                      <img src={msg.recipe.imageUrl} className="w-full h-full object-cover" alt="Recipe" />
                      {isVideoGenerating === msg.id && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
                          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3"></div>
                          <p className="text-[10px] text-white font-black uppercase tracking-widest animate-pulse">
                            {LOADING_MESSAGES[loadingStep]}
                          </p>
                        </div>
                      )}
                    </>
                  )}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                    <span className="material-icons-round text-orange-500 text-xs">local_fire_department</span>
                    <span className="text-[10px] font-black text-slate-900">{msg.recipe.calories}</span>
                  </div>
                </div>
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="font-bold text-base">{msg.recipe.name}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{msg.recipe.description}</p>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] font-bold">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <span className="material-icons-round text-sm">schedule</span>
                      {msg.recipe.prepTime}
                    </div>
                    <div className="flex items-center gap-1.5 text-green-500">
                      <span className="material-icons-round text-sm">trending_down</span>
                      {msg.recipe.gi}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      disabled={!!isVideoGenerating || !!generatedVideos[msg.id]}
                      onClick={() => handleGenerateVideo(msg.id, msg.recipe!)}
                      className={`flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-xs transition-all ${
                        generatedVideos[msg.id] 
                          ? 'bg-slate-100 text-slate-400 cursor-default' 
                          : 'bg-primary/10 text-primary hover:bg-primary/20 active:scale-95'
                      }`}
                    >
                      <span className="material-icons-round text-sm">videocam</span>
                      {generatedVideos[msg.id] ? 'Prep Video Ready' : t('watchPrep')}
                    </button>
                    <button className="w-full bg-primary text-white py-3 rounded-2xl font-bold text-xs shadow-lg shadow-primary/20 active:scale-95 transition-all">
                      {t('savePlan')}
                    </button>
                  </div>
                </div>
              </div>
            )}
            <span className={`text-[9px] font-bold text-slate-400 ${msg.sender === 'user' ? 'mr-2' : 'ml-10'}`}>
              {msg.timestamp}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-end gap-2 ml-2">
            <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-400 animate-pulse">
              <span className="material-icons-round text-[12px]">smart_toy</span>
            </div>
            <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl flex gap-1">
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 p-5 pb-10">
        <div className="flex items-center gap-3">
          <button className="p-3 text-slate-400 hover:text-primary transition-colors">
            <span className="material-icons-round">add</span>
          </button>
          <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-3xl px-5 py-2 flex items-center">
            <input 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about Mediterranean recipes..."
              className="w-full bg-transparent border-none focus:ring-0 text-sm py-2"
            />
            <button className="text-slate-400 hover:text-primary">
              <span className="material-icons-round text-xl">mic</span>
            </button>
          </div>
          <button 
            onClick={handleSend}
            className="p-3.5 bg-primary text-white rounded-full shadow-xl shadow-primary/30 transition-transform active:scale-90"
          >
            <span className="material-icons-round">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatInterface;
