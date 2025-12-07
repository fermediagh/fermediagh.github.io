
import React from 'react';
import { Check, Zap, Briefcase, Diamond } from 'lucide-react';
import { SectionId, SiteContent } from '../types';

interface PricingProps {
  content: SiteContent;
}

const Pricing: React.FC<PricingProps> = ({ content }) => {
  const plans = [
    {
      name: 'Sprint',
      price: 'Custom',
      description: 'Single project execution for brands that need high-impact assets fast.',
      icon: <Zap size={24} className="text-white" />,
      features: [
        'Creative Direction',
        '2-3 Design Concepts',
        'Social Media Assets (10)',
        '1 Round of Revision',
        '72-Hour Turnaround'
      ],
      highlight: false
    },
    {
      name: 'Studio',
      price: '$2,500',
      period: '/mo',
      description: 'Your dedicated creative partner. A steady stream of content for growth.',
      icon: <Briefcase size={24} className="text-white" />,
      features: [
        'Dedicated Designer',
        'Unlimited Requests',
        'Video & Motion Graphics',
        'Weekly Strategy Sync',
        'Priority Support'
      ],
      highlight: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Full-scale integration for large organizations requiring bespoke solutions.',
      icon: <Diamond size={24} className="text-white" />,
      features: [
        'Full Creative Team',
        'Brand Identity Systems',
        'Custom AI Model Training',
        '24/7 Asset Management',
        'White Label Service'
      ],
      highlight: false
    }
  ];

  return (
    <section id={SectionId.PRICING} className="py-24 bg-surface border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">{content.pricingTitle}</h2>
          <p className="text-gray-400 text-lg">
            {content.pricingDescription}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={plan.name}
              className={`relative rounded-2xl p-8 border transition-all duration-300 ${
                plan.highlight 
                  ? 'bg-white/5 border-primary shadow-[0_0_30px_rgba(16,185,129,0.1)] scale-105 z-10' 
                  : 'bg-background border-white/10 hover:border-white/20'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-xl ${plan.highlight ? 'bg-primary' : 'bg-white/10'}`}>
                  {plan.icon}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-3xl font-bold text-white">{plan.price}</span>
                {plan.period && <span className="text-gray-500 text-sm font-medium">{plan.period}</span>}
              </div>

              <p className="text-gray-400 text-sm mb-8 leading-relaxed border-b border-white/10 pb-8 min-h-[80px]">
                {plan.description}
              </p>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <Check size={16} className={`mt-0.5 ${plan.highlight ? 'text-primary' : 'text-gray-500'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-lg font-bold transition-all ${
                plan.highlight 
                  ? 'bg-primary text-white hover:bg-secondary' 
                  : 'bg-white text-black hover:bg-gray-200'
              }`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
