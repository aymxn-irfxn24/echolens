import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from './components/Header';
import OutputCard from './components/OutputCard';
import LoadingSpinner from './components/LoadingSpinner';
import ToneSidebar from './components/ToneSidebar';
import { explainText } from './services/geminiService';
import { ExplanationResult, ToneType } from './types';
import { COOLDOWN_SECONDS, STORAGE_KEY, MAX_CHARS, PREFERENCE_KEY } from './constants';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [selectedTone, setSelectedTone] = useState<ToneType>('professional');
  const [defaultTone, setDefaultTone] = useState<ToneType>('professional');
  const [result, setResult] = useState<ExplanationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('echolens_theme');
    const initialTheme = savedTheme ? savedTheme === 'dark' : true;
    setIsDarkMode(initialTheme);

    const savedRes = localStorage.getItem(STORAGE_KEY);
    if (savedRes) {
      try {
        setResult(JSON.parse(savedRes));
      } catch (e) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    const savedPrefs = localStorage.getItem(PREFERENCE_KEY);
    if (savedPrefs) {
      try {
        const prefs = JSON.parse(savedPrefs);
        if (prefs.defaultTone) {
          setDefaultTone(prefs.defaultTone);
          setSelectedTone(prefs.defaultTone);
        }
      } catch (e) {
        localStorage.removeItem(PREFERENCE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('echolens_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const charCount = inputText.length;
  const counterClass = useMemo(() => {
    if (charCount >= MAX_CHARS) return 'text-red-600 font-black scale-110';
    if (charCount >= MAX_CHARS * 0.9) return 'text-gold font-black';
    return 'text-onyx/30 dark:text-cream-secondary/40';
  }, [charCount]);

  const handleSetDefaultTone = (tone: ToneType) => {
    setDefaultTone(tone);
    localStorage.setItem(PREFERENCE_KEY, JSON.stringify({ defaultTone: tone }));
  };

  const handleFileUpload = (file: File) => {
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = (e.target?.result as string).slice(0, MAX_CHARS);
        setInputText(text);
      };
      reader.readAsText(file);
    } else {
      setError("Please provide a valid document (.txt) for processing.");
      setTimeout(() => setError(null), 4000);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const handleSubmit = useCallback(async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading || cooldown > 0) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await explainText(inputText, selectedTone);
      const newResult: ExplanationResult = {
        ...response,
        originalText: inputText,
        timestamp: Date.now(),
        tone: selectedTone,
      };
      
      setResult(newResult);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newResult));
      setCooldown(COOLDOWN_SECONDS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected interruption occurred. Please re-initiate.");
    } finally {
      setIsLoading(false);
    }
  }, [inputText, isLoading, cooldown, selectedTone]);

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-500 bg-bone dark:bg-onyx-dark overflow-x-hidden relative">
      
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-[0.03] dark:opacity-[0.1]">
        <div className="absolute top-[-15%] right-[-10%] w-[50rem] h-[50rem] bg-gold blur-[200px] rounded-full opacity-40"></div>
        <div className="absolute bottom-[-15%] left-[-10%] w-[50rem] h-[50rem] bg-gold-dark blur-[200px] rounded-full opacity-20"></div>
      </div>

      <nav className="fixed top-0 w-full z-40 px-6 sm:px-12 py-8 flex justify-between items-center bg-bone/80 dark:bg-onyx-dark/80 backdrop-blur-xl border-b border-gold/10">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="flex items-center gap-4 text-onyx dark:text-gold font-black text-[10px] uppercase tracking-[0.7em] group transition-all"
        >
          <div className="relative w-8 h-[2px] bg-onyx dark:bg-gold overflow-hidden group-hover:w-12 transition-all duration-500">
             <div className="absolute inset-0 bg-gold-dark translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700"></div>
          </div>
          Menu
        </button>
        
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="text-onyx dark:text-gold font-black text-[10px] uppercase tracking-[0.5em] border border-gold/30 px-6 py-3 hover:bg-gold/10 hover:border-gold transition-all rounded-sm active:scale-95 shadow-lg shadow-black/5"
        >
          {isDarkMode ? 'APPEARANCE: NOIR' : 'APPEARANCE: BONE'}
        </button>
      </nav>

      <div className="pt-32 flex-grow max-w-7xl mx-auto px-6 sm:px-12 w-full flex flex-col items-center relative z-10">
        
        <Header />

        <main className="w-full max-w-3xl mb-32">
          <div 
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`relative p-8 sm:p-14 border rounded-sm transition-all duration-700 shadow-2xl ${
              isDragging 
                ? 'bg-gold/5 border-gold scale-[1.02]' 
                : 'bg-bone-dark/20 dark:bg-onyx border-gold/20 dark:border-onyx-border shadow-black/60'
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-14">
              <div className="relative">
                <div className="flex justify-between items-end mb-10">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.7em] text-onyx/60 dark:text-cream-secondary/50">
                      Source Content
                    </label>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-onyx/40 dark:text-cream-secondary/30 font-bold italic">Paste what you don’t understand</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 border-l border-gold/20 pl-6">
                    <span className="text-[10px] font-black text-gold uppercase tracking-[0.5em]">Active Lens</span>
                    <span className="text-[14px] font-serif italic text-onyx dark:text-cream-primary tracking-tight">{selectedTone.toUpperCase()}</span>
                  </div>
                </div>
                
                <textarea
                  className="w-full h-80 bg-transparent border-b border-gold/20 p-0 text-onyx dark:text-cream-primary placeholder:text-onyx/10 dark:placeholder:text-cream-primary/10 focus:outline-none focus:border-gold transition-all resize-none text-xl font-serif leading-relaxed"
                  placeholder="Insert complex text here..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={isLoading}
                />
                
                <div className="mt-8 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className={`w-2.5 h-2.5 rounded-full ${isDragging ? 'bg-gold animate-ping' : 'bg-gold/30'}`}></div>
                    <span className="text-[10px] font-black tracking-[0.4em] uppercase text-onyx/40 dark:text-cream-secondary/40">
                      {isDragging ? 'Release to clarify' : 'System standby'}
                    </span>
                  </div>
                  <div className={`text-[10px] font-black tracking-[0.5em] transition-all duration-300 ${counterClass}`}>
                    {charCount} / {MAX_CHARS}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 items-center justify-end pt-6">
                <button
                  type="button"
                  onClick={() => { setInputText(''); setResult(null); }}
                  className="text-[10px] font-black text-onyx/30 dark:text-cream-secondary/30 hover:text-red-800 dark:hover:text-red-500 transition-colors uppercase tracking-[0.6em] px-4 py-2"
                >
                  Reset Engine
                </button>
                <button
                  type="submit"
                  disabled={isLoading || cooldown > 0 || !inputText.trim()}
                  className={`px-20 py-6 rounded-sm font-black uppercase tracking-[0.7em] text-[12px] transition-all duration-500 active:scale-95 border ${
                    isLoading || cooldown > 0 || !inputText.trim()
                      ? 'bg-transparent text-onyx/10 dark:text-cream-primary/10 border-gold/10 cursor-not-allowed'
                      : 'bg-onyx dark:bg-gold text-gold dark:text-onyx border-onyx dark:border-gold hover:shadow-gold/30 hover:-translate-y-1'
                  }`}
                >
                  {isLoading ? 'Clarifying...' : cooldown > 0 ? `WAIT ${cooldown}S` : 'EXPLAIN IT SIMPLY'}
                </button>
              </div>
            </form>
          </div>

          {error && (
            <div className="mt-10 p-8 bg-red-500/5 border border-red-500/20 text-red-700 dark:text-red-400 text-[11px] font-black uppercase tracking-[0.5em] rounded-sm text-center fade-in">
              {error}
            </div>
          )}

          {isLoading && (
             <div className="mt-20 animate-in fade-in zoom-in duration-1000">
               <LoadingSpinner />
             </div>
          )}
          
          {!isLoading && result && (
            <div className="animate-in fade-in slide-in-from-bottom-16 duration-700">
              <OutputCard result={result} />
            </div>
          )}
        </main>
      </div>

      <footer className="py-24 border-t border-gold/10 bg-bone-dark/40 dark:bg-onyx/60 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-16 text-center md:text-left">
          <div className="space-y-6">
            <h4 className="text-[14px] font-black uppercase tracking-[0.8em] text-onyx dark:text-gold">EchoLens</h4>
            <div className="text-[11px] font-bold uppercase tracking-[0.5em] text-onyx/50 dark:text-cream-secondary/50 leading-loose">
              © 2026 EchoLens • Your lens to clarity<br/>
              © EchoPixel Labs
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-16">
            {['About', 'Contact', 'Privacy', 'Terms'].map((link) => (
              <a 
                key={link} 
                href="#" 
                className="text-[11px] font-black uppercase tracking-[0.7em] text-onyx/70 dark:text-cream-secondary/60 hover:text-gold transition-all hover:tracking-[0.85em]"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <ToneSidebar 
        isOpen={isSidebarOpen} 
        selectedTone={selectedTone} 
        defaultTone={defaultTone}
        onSelect={(tone) => { setSelectedTone(tone); }} 
        onSetDefault={handleSetDefaultTone}
        onClose={() => setIsSidebarOpen(false)} 
      />
    </div>
  );
};

export default App;