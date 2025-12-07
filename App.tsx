
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import ConceptLab from './components/ConceptLab';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { INITIAL_PROJECTS, INITIAL_SITE_CONTENT } from './constants';
import { Project, SiteContent } from './types';

const App: React.FC = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [siteContent, setSiteContent] = useState<SiteContent>(INITIAL_SITE_CONTENT);

  // Initialize data from localStorage
  useEffect(() => {
    // Load Projects
    const savedProjects = localStorage.getItem('fermediagh_projects');
    if (savedProjects) {
      try {
        setProjects(JSON.parse(savedProjects));
      } catch (e) {
        console.error("Failed to parse saved projects", e);
        setProjects(INITIAL_PROJECTS);
      }
    } else {
      setProjects(INITIAL_PROJECTS);
    }

    // Load Logo
    const savedLogo = localStorage.getItem('fermediagh_logo');
    if (savedLogo) {
      setLogoUrl(savedLogo);
    }

    // Load Site Content
    const savedContent = localStorage.getItem('fermediagh_content');
    if (savedContent) {
      try {
        setSiteContent(JSON.parse(savedContent));
      } catch (e) {
        console.error("Failed to parse saved content", e);
        setSiteContent(INITIAL_SITE_CONTENT);
      }
    } else {
      setSiteContent(INITIAL_SITE_CONTENT);
    }
  }, []);

  const handleSetLogoUrl = (url: string | null) => {
    setLogoUrl(url);
    if (url) {
      localStorage.setItem('fermediagh_logo', url);
    } else {
      localStorage.removeItem('fermediagh_logo');
    }
  };

  const handleSetSiteContent = (content: SiteContent) => {
    setSiteContent(content);
    localStorage.setItem('fermediagh_content', JSON.stringify(content));
  };

  return (
    <main className="bg-background text-white min-h-screen selection:bg-primary selection:text-white relative">
      <Navigation logoUrl={logoUrl} />
      <Hero content={siteContent} />
      <Services content={siteContent} />
      
      {/* Dynamic Portfolio */}
      <Portfolio projects={projects} />
      
      <Pricing content={siteContent} />

      <ConceptLab content={siteContent} />
      
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} content={siteContent} />

      {/* Admin Interface */}
      <AdminPanel 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
        projects={projects}
        setProjects={setProjects}
        logoUrl={logoUrl}
        setLogoUrl={handleSetLogoUrl}
        siteContent={siteContent}
        setSiteContent={handleSetSiteContent}
      />
    </main>
  );
};

export default App;
