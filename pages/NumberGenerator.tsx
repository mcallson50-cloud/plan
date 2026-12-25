import React, { useState } from 'react';
import { Hash, Smartphone, Check, Copy, RefreshCw, Phone } from 'lucide-react';

const NumberGenerator = () => {
  const [currentNumber, setCurrentNumber] = useState<string | null>(null),
    [history, setHistory] = useState<string[]>([]),
    [copied, setCopied] = useState(false),
    generateNumber = () => {
      const v = Math.floor(Math.random() * 799 + 201),
        p = Math.floor(Math.random() * 800 + 200),
        _ = Math.floor(Math.random() * 9e3 + 1e3),
        T = `+1 (${v}) ${p}-${_}`;
      setCurrentNumber(T), setHistory(U => [T, ...U.slice(0, 4)]), setCopied(false);
    },
    copyToClipboard = (v: string) => {
      navigator.clipboard.writeText(v), setCopied(true), setTimeout(() => setCopied(false), 2e3);
    };
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-indigo-50 px-4 py-1.5 rounded-full text-indigo-600 border border-indigo-100">
          <Hash size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">Utility Tool</span>
        </div>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto font-light">A simple utility for developers and testers to generate formatted mock USA phone numbers for form testing and validation.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Smartphone size={120} />
          </div>
          <div className="min-h-[120px] flex flex-col items-center justify-center text-center space-y-6">
            {currentNumber ? (
              <div className="space-y-4 w-full animate-in fade-in zoom-in duration-300">
                <span className="text-5xl md:text-6xl font-mono font-bold text-slate-900 tracking-tighter">
                  {currentNumber}
                </span>
                <div className="flex justify-center">
                  <button onClick={() => copyToClipboard(currentNumber)} className={`flex items-center space-x-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${copied ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}>
                    {copied ? (
                      <>
                        <Check size={16} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-slate-400 font-medium italic">Ready to generate...</p>
              </div>
            )}
          </div>
          <button onClick={generateNumber} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-slate-800 transition-all shadow-xl active:scale-[0.98]">
            <RefreshCw size={20} className={currentNumber ? "animate-spin-slow" : ""} />
            <span>Generate New Number</span>
          </button>
        </div>
        <div className="md:col-span-5 space-y-8">
          <div className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 space-y-6">
            <h3 className="font-bold text-slate-900 flex items-center space-x-2">
              <RefreshCw size={18} className="text-indigo-600" />
              <span>Recent History</span>
            </h3>
            {history.length === 0 ? (
              <p className="text-sm text-slate-400 italic">No numbers generated yet.</p>
            ) : (
              <div className="space-y-3">
                {history.map((v, p) => (
                  <div key={p} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100 shadow-sm animate-in slide-in-from-right duration-300" style={{
  animationDelay: `${p * 100}ms`
}}>
                    <span className="font-mono font-bold text-slate-600">
                      {v}
                    </span>
                    <button onClick={() => copyToClipboard(v)} className="text-slate-400 hover:text-indigo-600 transition-colors">
                      <Copy size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="p-8 border-2 border-dashed border-slate-200 rounded-[2.5rem] space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <Phone size={18} />
              </div>
              <h3 className="font-bold text-slate-900">Format Guide</h3>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Generated numbers follow the standard North American Numbering Plan (NANP) format:
              <br />
              <br />
              <code className="bg-slate-100 px-2 py-1 rounded text-slate-900 font-bold">+1 (Area) XXX-XXXX</code>
              <br />
              <br />
              Note: These are purely mock numbers intended for layout testing and placeholder use only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumberGenerator;
