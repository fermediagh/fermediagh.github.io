import React from 'react';
import { Palette, Share2, Fingerprint, Box } from 'lucide-react';
import { SERVICES } from '../constants';
import { SectionId, SiteContent } from '../types';

interface ServicesProps {
  content: SiteContent;
}

const iconMap: Record<string, React.ReactNode> = {
  Palette: <Palette className="w-8 h-8" />,
  Share2: <Share2 className="w-8 h-8" />,
  Fingerprint: <Fingerprint className="w-8 h-8" />,
  Box: <Box className="w-8 h-8" />,
};

const Services: React.FC<ServicesProps> = ({ content }) => {
  return (
    <section id={SectionId.ABOUT} className="py-24 bg-surface border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">{content.servicesTitle}</h2>
          <p className="text-gray-400 text-lg">
            {content.servicesDescription}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id} 
              className="p-8 bg-background border border-white/5 rounded-xl hover:border-primary/50 transition-colors group"
            >
              <div className="mb-6 text-gray-400 group-hover:text-primary transition-colors">
                {iconMap[service.icon]}
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;