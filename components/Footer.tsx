import React from 'react';
import { Mail, Instagram, Linkedin, Twitter, Lock } from 'lucide-react';
import { SectionId, SiteContent } from '../types';

interface FooterProps {
  onOpenAdmin: () => void;
  content: SiteContent;
}

const Footer: React.FC<FooterProps> = ({ onOpenAdmin, content }) => {
  return (
    <footer id={SectionId.CONTACT} className="bg-black text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">{content.footerTitle}</h2>
            <p className="text-gray-400 text-lg max-w-md mb-8">
              {content.footerDescription}
            </p>
            <a 
              href={`mailto:${content.contactEmail}`}
              className="inline-flex items-center gap-2 text-2xl font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors"
            >
              <Mail size={24} />
              {content.contactEmail}
            </a>
          </div>

          <div className="flex flex-col justify-end items-start md:items-end">
             <div className="flex gap-6 mb-8">
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-colors">
                 <Instagram size={24} />
               </a>
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-colors">
                 <Linkedin size={24} />
               </a>
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-colors">
                 <Twitter size={24} />
               </a>
             </div>
             <p className="text-gray-500 text-sm">
               Based in Digital Space.<br />
               Available Worldwide.
             </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} fermediagh. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0 items-center">
            <button 
              onClick={onOpenAdmin}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Lock size={12} />
              Admin
            </button>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;