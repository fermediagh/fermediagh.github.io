import React, { useState } from 'react';
import { Wand2, Loader2, Sparkles } from 'lucide-react';
import { SectionId, SiteContent } from '../types';
import { generateCreativeConcepts } from '../services/geminiService';

interface ConceptLabProps {
  content: SiteContent;
}

const ConceptLab: React.FC<ConceptLabProps> = ({ content }) => {
  const [brand, setBrand] = useState('');
  const [industry, setIndustry] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand || !industry) return;

    setLoading(true);
    setResult(null);
    
    // Simulate a slight delay for better UX if API is too fast, gives feeling of "thinking"
    const response = await generateCreativeConcepts(brand, industry);
    setResult(response);
    setLoading(false);
  };

  return (
    <section id={SectionId.AI_LAB} className="py-24 bg-background relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-surface/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3 bg-primary/20 rounded-full text-primary mb-4">
              <Wand2 size={24} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{content.aiLabTitle}</h2>
            <p className="text-gray-400">
              {content.aiLabDescription}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4 mb-8">
            <input 
              type="text" 
              placeholder="Brand Name (e.g. Aura)" 
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              required
            />
            <input 
              type="text" 
              placeholder="Industry (e.g. Skincare)" 
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              required
            />
            <button 
              type="submit" 
              disabled={loading}
              className="bg-white text-black font-bold rounded-lg px-4 py-3 hover:bg-primary hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
              Generate
            </button>
          </form>

          {result && (
            <div className="bg-background/80 rounded-xl p-6 border border-white/10 animate-fade-in">
              <h3 className="text-sm font-mono text-gray-500 mb-4 border-b border-white/10 pb-2">GENERATED OUTPUT_</h3>
              <div 
                className="prose prose-invert max-w-none prose-h3:text-accent prose-h3:text-lg prose-h3:font-bold prose-p:text-gray-300 prose-li:text-gray-400"
                dangerouslySetInnerHTML={{ __html: result }} 
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ConceptLab;