import React from 'react';
import { ToneType } from '../types';

interface ToneOption {
  id: ToneType;
  label: string;
  description: string;
  tooltip: string;
}

const tones: ToneOption[] = [
  { id: 'professional', label: 'Professional', description: 'Formal and precise', tooltip: 'Sophisticated and direct clarity for professional context.' },
  { id: 'genz', label: 'Gen Z', description: 'Casual and modern', tooltip: 'Informal, punchy, and modern vernacular with slang.' },
  { id: 'sarcastic', label: 'Sarcastic & Funny', description: 'Dry wit and humor', tooltip: 'Clever, playful, and slightly mocking but insightful.' },
  { id: 'professor', label: 'Professor', description: 'Academic yet simple', tooltip: 'Structured and authoritative pedagogical approach.' },
  { id: 'tutor', label: 'Friendly Tutor', description: 'Encouraging', tooltip: 'Patient, supportive, and clear step-by-step guidance.' },
  { id: 'brutal', label: 'Brutally Simple', description: 'Bare essentials', tooltip: 'Minimalist and extremely basic language for absolute beginners.' },
  { id: 'tech', label: 'Tech Geek', description: 'Logical analogies', tooltip: 'Systems-based and logical technical frameworks.' },
  { id: 'storyteller', label: 'Storyteller', description: 'Narrative style', tooltip: 'Conceptual clarity through engaging, concrete stories.' },
];

interface ToneSidebarProps {
  isOpen: boolean;
  selectedTone: ToneType;
  defaultTone: ToneType;
  onSelect: (tone: ToneType) => void;
  onSetDefault: (tone: ToneType) => void;
  onClose: () => void;
}

const ToneSidebar: React.FC<ToneSidebarProps> = ({ isOpen, selectedTone, defaultTone, onSelect, onSetDefault, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-onyx/80 backdrop-blur-sm z-40 transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 bg-bone dark:bg-onyx border-r border-gold/20 dark:border-onyx-border shadow-2xl z-50 transform transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-8 pb-4 border-b border-gold/10">
            <div className="flex justify-between items-center mb-10">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gold">EchoLens Menu</span>
              <button onClick={onClose} className="p-2 text-onyx dark:text-gold hover:text-gold-dark transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            
            {/* Tab Header */}
            <div className="flex">
              <button className="px-6 py-2 border-b-2 border-gold text-[11px] font-black uppercase tracking-[0.3em] text-onyx dark:text-gold">
                Personality
              </button>
            </div>
          </div>

          {/* Tone List */}
          <div className="flex-grow overflow-y-auto no-scrollbar p-6 pt-8 space-y-4">
            {tones.map((tone) => (
              <div key={tone.id} className="relative group">
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-4 py-2 bg-onyx dark:bg-gold-dark text-gold dark:text-onyx text-[10px] font-bold uppercase tracking-widest rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-[60] border border-gold/30 shadow-2xl hidden lg:block">
                  {tone.tooltip}
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-onyx dark:bg-gold-dark rotate-45 border-l border-b border-gold/30"></div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onSelect(tone.id)}
                    className={`flex-grow text-left p-4 rounded-sm border transition-all duration-300 flex flex-col ${
                      selectedTone === tone.id
                        ? 'bg-gold dark:bg-gold border-gold text-onyx shadow-lg'
                        : 'bg-transparent border-gold/10 text-onyx dark:text-cream-primary hover:border-gold/40'
                    }`}
                  >
                    <div className="text-[11px] font-black uppercase tracking-widest mb-1">{tone.label}</div>
                    <div className="text-[9px] opacity-60 uppercase tracking-widest leading-tight">{tone.description}</div>
                  </button>
                  <button 
                    onClick={() => onSetDefault(tone.id)}
                    className={`p-3 border transition-colors flex items-center justify-center rounded-sm ${
                      defaultTone === tone.id 
                        ? 'border-gold text-gold bg-gold/5' 
                        : 'border-gold/10 text-onyx/30 dark:text-cream-secondary/40 hover:text-gold hover:border-gold'
                    }`}
                    title="Set as permanent default"
                  >
                    <svg className="w-5 h-5" fill={defaultTone === tone.id ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 border-t border-gold/10">
            <p className="text-[9px] uppercase tracking-[0.4em] text-onyx/40 dark:text-cream-secondary/30 font-black text-center">
              EchoLens Precision Series
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ToneSidebar;