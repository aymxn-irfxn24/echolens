import React, { useState } from 'react';
import { ExplanationResult } from '../types';

interface OutputCardProps {
  result: ExplanationResult;
}

const formatText = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold text-onyx dark:text-gold uppercase tracking-tight">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

const CopyButton: React.FC<{ text: string; label: string }> = ({ text, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-2 px-4 py-2 rounded-sm border transition-all duration-300 text-[9px] font-black uppercase tracking-widest ${
        copied 
          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600' 
          : 'bg-bone-dark/20 dark:bg-onyx border-gold/30 text-onyx dark:text-gold hover:border-gold active:scale-95'
      }`}
    >
      {copied ? 'Copied' : label}
    </button>
  );
};

const OutputCard: React.FC<OutputCardProps> = ({ result }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleDownload = () => {
    const content = `
ECHOLENS | CLARITY REPORT
-------------------------
TIMESTAMP: ${new Date(result.timestamp).toLocaleString()}
LENS: ${result.tone.toUpperCase()}

ORIGINAL TEXT:
${result.originalText}

SIMPLE EXPLANATION:
${result.explanation}

PRACTICAL APPLICATION:
${result.example}

-------------------------
© 2026 EchoLens • EchoPixel Labs
    `.trim();
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `echolens-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 fade-in">
      <div className="bg-bone-dark/10 dark:bg-onyx border border-gold/30 dark:border-onyx-border rounded-sm overflow-hidden shadow-2xl">
        <div className="bg-onyx dark:bg-black/60 px-8 py-4 flex justify-between items-center text-[10px] text-gold font-black uppercase tracking-[0.4em]">
          <div className="flex items-center gap-6">
            <span>Lens: {result.tone}</span>
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hover:text-gold-light transition-colors border-l border-gold/20 pl-6"
            >
              {isCollapsed ? '[ EXPAND ]' : '[ COLLAPSE ]'}
            </button>
          </div>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 hover:text-gold-light transition-colors group"
          >
            <svg className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Download Report
          </button>
        </div>

        {!isCollapsed && (
          <div className="p-10 sm:p-14 space-y-12 animate-in fade-in duration-700">
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-onyx dark:text-cream-secondary/50 mb-8 border-b border-gold/10 pb-2 inline-block">
                Simple Explanation
              </h3>
              <p className="text-2xl font-serif text-onyx dark:text-cream-primary leading-relaxed mb-8">
                {formatText(result.explanation)}
              </p>
              <div className="flex justify-end">
                <CopyButton text={result.explanation} label="Copy Explanation" />
              </div>
            </section>

            <div className="h-px bg-gold/10 w-full" />

            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-onyx dark:text-cream-secondary/50 mb-8 border-b border-gold/10 pb-2 inline-block">
                Practical Application
              </h3>
              <p className="text-xl font-serif text-onyx/80 dark:text-gold-light leading-relaxed italic mb-8">
                {formatText(result.example)}
              </p>
              <div className="flex justify-end">
                <CopyButton text={result.example} label="Copy Example" />
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputCard;