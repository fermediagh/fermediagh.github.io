import React, { useState, useMemo } from 'react';
import { ArrowUpRight, Layers, Lock, Unlock } from 'lucide-react';
import { SectionId, Project } from '../types';

interface PortfolioProps {
  projects: Project[];
}

const CATEGORIES = [
  'All',
  'Photography',
  'Photo Manipulation',
  'Graphic Design',
  'Animations',
  'AI Content',
  'Your Proposal'
];

const GalleryItem: React.FC<{ project: Project; aspect: string }> = ({ project, aspect }) => (
  <div className={`group relative overflow-hidden rounded-lg bg-surface border border-white/5 ${aspect} animate-fade-in`}>
    <img 
      src={project.imageUrl} 
      alt={project.title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
      <div className="flex gap-2 mb-2 flex-wrap">
        <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-primary text-white rounded-sm">
          {project.category}
        </span>
        {project.tags.slice(0, 2).map(tag => (
          <span key={tag} className="text-[10px] uppercase tracking-wider font-medium px-2 py-1 bg-white/20 backdrop-blur-sm rounded-sm text-white">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="font-display text-2xl font-bold mb-1 flex items-center gap-2 text-white">
        {project.title}
        <ArrowUpRight size={18} />
      </h3>
      <p className="text-sm text-gray-300 line-clamp-2">{project.description}</p>
    </div>
  </div>
);

const Portfolio: React.FC<PortfolioProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isProposalUnlocked, setIsProposalUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);

  // Filter projects based on the active category
  const displayedProjects = useMemo(() => {
    if (activeCategory === 'All') {
      // Exclude 'Your Proposal' from the 'All' view to keep it hidden
      return projects.filter(p => p.category !== 'Your Proposal');
    }
    return projects.filter(p => p.category === activeCategory);
  }, [projects, activeCategory]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded password for demonstration
    if (passwordInput.trim().toLowerCase() === 'fermediagh') {
      setIsProposalUnlocked(true);
      setAuthError(false);
    } else {
      setAuthError(true);
      setPasswordInput('');
    }
  };

  return (
    <section id={SectionId.PORTFOLIO_SOCIAL} className="py-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="mb-12 text-center md:text-left">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">Our Portfolios.</h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Versatility is our strength. Explore our specialized galleries ranging from traditional photography to avant-garde AI generation.
          </p>
        </div>
        
        {/* Category Navigation (Tabs) */}
        <div className="flex flex-wrap gap-3 mb-12 border-b border-white/10 pb-4 md:justify-start justify-center">
          {CATEGORIES.map(category => (
             <button
               key={category}
               onClick={() => {
                 setActiveCategory(category);
                 setAuthError(false);
                 setPasswordInput('');
               }}
               className={`px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                 activeCategory === category 
                   ? 'bg-white text-black scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                   : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
               }`}
             >
               {category === 'Your Proposal' && !isProposalUnlocked ? <Lock size={14} /> : null}
               {category}
             </button>
           ))}
        </div>

        {/* Locked State for Proposal */}
        {activeCategory === 'Your Proposal' && !isProposalUnlocked ? (
          <div className="max-w-md mx-auto py-20 text-center animate-fade-in border border-white/10 rounded-2xl bg-surface/50 backdrop-blur-sm p-10">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="text-primary w-8 h-8" />
            </div>
            <h3 className="font-display text-2xl font-bold mb-3">Client Access Required</h3>
            <p className="text-gray-400 mb-8">
              This section contains sensitive conceptual work and strategy. Please enter the access code provided to you.
            </p>
            
            <form onSubmit={handleUnlock} className="space-y-4">
              <input 
                type="password" 
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter access code"
                className={`w-full bg-background border rounded-lg px-4 py-3 text-center text-white focus:outline-none focus:ring-2 transition-all ${
                  authError ? 'border-red-500 focus:ring-red-500/50' : 'border-white/10 focus:border-primary focus:ring-primary/50'
                }`}
                autoFocus
              />
              {authError && <p className="text-red-500 text-sm">Incorrect access code.</p>}
              
              <button 
                type="submit"
                className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                <Unlock size={18} />
                Unlock Proposal
              </button>
              <p className="text-xs text-gray-600 mt-4">Try 'fermediagh' for demo</p>
            </form>
          </div>
        ) : (
          /* Dynamic Grid */
          displayedProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[350px] animate-fade-in">
               {displayedProjects.map((project, idx) => {
                 // Create a varied masonry-like feel by spanning some items
                 // Only apply spans if viewing 'All' to keep specific galleries uniform
                 const isFeatured = activeCategory === 'All' && ((idx % 7 === 0) || (idx % 7 === 4)); 
                 const spanClass = isFeatured ? "md:col-span-2 md:row-span-2" : "col-span-1 row-span-1";
                 
                 return (
                   <div 
                      key={project.id} 
                      className={`${spanClass}`}
                    >
                     <GalleryItem 
                       project={project} 
                       aspect="h-full w-full"
                     />
                   </div>
                 );
               })}
            </div>
          ) : (
            /* Empty State */
            <div className="py-24 text-center border border-dashed border-white/10 rounded-xl animate-fade-in">
              <Layers className="mx-auto h-12 w-12 mb-4 text-gray-600" />
              <p className="text-xl text-gray-400 font-medium">No projects found in {activeCategory}</p>
              <p className="text-gray-500 mt-2">Upload some work to populate this gallery.</p>
            </div>
          )
        )}

      </div>
    </section>
  );
};

export default Portfolio;