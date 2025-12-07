import React, { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SectionId, SiteContent } from '../types';

interface HeroProps {
  content: SiteContent;
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let mouse = { x: -1000, y: -1000, radius: 200 };

    const handleResize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Use clientX/Y directly or adjust if canvas is offset, but for fixed/absolute bg client coordinates usually work well if we subtract bounding rect for precision
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    class Particle {
      x: number;
      y: number;
      dx: number;
      dy: number;
      size: number;
      density: number;
      
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.dx = (Math.random() - 0.5) * 0.5;
        this.dy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 0.5;
        this.density = (Math.random() * 30) + 1;
      }

      update() {
        // Movement
        this.x += this.dx;
        this.y += this.dy;

        // Boundary Check (bounce)
        if (this.x < 0 || this.x > canvas.width) this.dx = -this.dx;
        if (this.y < 0 || this.y > canvas.height) this.dy = -this.dy;

        // Mouse Interaction
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        // Repulsion logic
        if (distance < mouse.radius) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            const directionX = forceDirectionX * force * this.density * 0.5;
            const directionY = forceDirectionY * force * this.density * 0.5;

            // Gentle push away
            if (distance < 100) {
              this.x -= directionX;
              this.y -= directionY;
            }
        }
      }

      draw() {
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(255, 255, 255, ${this.size * 0.15})`;
        ctx!.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const particleCount = Math.floor((canvas.width * canvas.height) / 12000);
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const connectParticles = () => {
      for (let a = 0; a < particles.length; a++) {
        // Connect to other particles
        for (let b = a; b < particles.length; b++) {
          let dx = particles[a].x - particles[b].x;
          let dy = particles[a].y - particles[b].y;
          let distance = dx * dx + dy * dy;

          if (distance < 150 * 150) { // Connection distance squared
            let opacity = 1 - (distance / (150 * 150));
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.1})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
        
        // Connect to mouse
        let dx = particles[a].x - mouse.x;
        let dy = particles[a].y - mouse.y;
        let distance = dx * dx + dy * dy;
        
        if (distance < mouse.radius * mouse.radius) {
           let opacity = 1 - (distance / (mouse.radius * mouse.radius));
           ctx.beginPath();
           // Use primary brand color (Emerald Green) for mouse connections
           // RGB for #10b981 is 16, 185, 129
           ctx.strokeStyle = `rgba(16, 185, 129, ${opacity * 0.4})`; 
           ctx.lineWidth = 1;
           ctx.moveTo(particles[a].x, particles[a].y);
           ctx.lineTo(mouse.x, mouse.y);
           ctx.stroke();
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      connectParticles();
      
      animationFrameId = requestAnimationFrame(animate);
    };

    // Setup
    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove); // Track global mouse to ensure smoothness
    
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id={SectionId.HERO} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-background z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        
        {/* Interactive Particle Canvas */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full opacity-60"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-medium text-accent">
            <Sparkles size={12} />
            <span>Next-Gen Design Studio</span>
          </div>
          
          <h1 
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500"
            dangerouslySetInnerHTML={{ __html: content.heroHeadline }}
          />
          
          <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed">
            {content.heroSubheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={`#${SectionId.PORTFOLIO_SOCIAL}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-sm hover:bg-primary hover:text-white transition-all group"
            >
              {content.heroCta}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={`#${SectionId.AI_LAB}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-sm hover:bg-white/5 transition-all"
            >
              Try AI Concept Lab
            </a>
          </div>
        </div>

        <div className="relative h-[400px] md:h-[600px] w-full rounded-2xl overflow-hidden hidden md:block border border-white/10 group">
          <img 
            src="https://picsum.photos/seed/art1/800/1000" 
            alt="Abstract AI Art" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-sm font-mono text-accent mb-2">Generative Output #892</p>
            <h3 className="font-display text-2xl font-bold">Infinite Creativity</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;