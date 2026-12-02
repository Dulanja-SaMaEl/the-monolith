import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-[#382418] text-[#F2E8DA] border-t border-[#8EC5FF]/25 pt-20 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F2E8DA]/15">
          {/* Visit Us Column (8 cols) */}
          <div className="md:col-span-7 lg:col-span-8">
            <ScrollReveal variant="badge-drop" delay={0}>
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#8EC5FF]/60 bg-[#8EC5FF]/15 text-[#8EC5FF] text-xs font-bold tracking-widest uppercase mb-8">
                Visit Us
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <ScrollReveal variant="card-flip-left" delay={100}>
                <div className="space-y-2">
                  <span className="font-oswald text-lg font-semibold text-[#F2E8DA] uppercase block border-b border-[#8EC5FF]/50 pb-1 w-fit">
                    Kurunegala
                  </span>
                  <p className="text-xs text-[#F2E8DA]/75 leading-relaxed font-normal">
                    Central Architecture Labs
                    <br />
                    Kurunegala, Sri Lanka
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="card-lift" delay={200}>
                <div className="space-y-2">
                  <span className="font-oswald text-lg font-semibold text-[#F2E8DA] uppercase block border-b border-[#8EC5FF]/50 pb-1 w-fit">
                    Giriulla
                  </span>
                  <p className="text-xs text-[#F2E8DA]/75 leading-relaxed font-normal">
                    Engineering &amp; Systems Hub
                    <br />
                    Giriulla, Sri Lanka
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="card-flip-right" delay={300}>
                <div className="space-y-2">
                  <span className="font-oswald text-lg font-semibold text-[#F2E8DA] uppercase block border-b border-[#8EC5FF]/50 pb-1 w-fit">
                    Colombo
                  </span>
                  <p className="text-xs text-[#F2E8DA]/75 leading-relaxed font-normal">
                    148 Galle Road, Suite 5B
                    <br />
                    Colombo 03, Sri Lanka
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Stay in Touch Column (4 cols) */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-start">
            <ScrollReveal variant="badge-drop" delay={150}>
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#8EC5FF]/60 bg-[#8EC5FF]/15 text-[#8EC5FF] text-xs font-bold tracking-widest uppercase mb-8 w-fit">
                Stay in Touch
              </div>
            </ScrollReveal>

            <div className="space-y-4">
              <ScrollReveal variant="horizontal-slide-right" delay={250}>
                <div>
                  <a
                    href="tel:+94765917189"
                    className="font-oswald text-2xl font-semibold text-[#F2E8DA] hover:text-[#8EC5FF] transition-colors block border-b border-[#8EC5FF]/40 pb-1 w-fit"
                  >
                    +94 76 591 7189
                  </a>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="horizontal-slide-right" delay={340}>
                <div>
                  <a
                    href="mailto:contact@monolith.lk"
                    className="font-oswald text-2xl font-semibold text-[#F2E8DA] hover:text-[#8EC5FF] transition-colors block border-b border-[#8EC5FF]/40 pb-1 w-fit"
                  >
                    contact@monolith.lk
                  </a>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="blur-focus" delay={420}>
                <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-[#F2E8DA]/80">
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#8EC5FF]">
                    Twitter / X
                  </a>
                  <span className="text-[#8EC5FF]">•</span>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#8EC5FF]">
                    LinkedIn
                  </a>
                  <span className="text-[#8EC5FF]">•</span>
                  <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="hover:text-[#8EC5FF]">
                    Dribbble
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <ScrollReveal variant="fade-up" delay={200} duration={650}>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F2E8DA]/70 gap-4 text-center sm:text-left">
            <p>
              © 2026 Monolith LK. Contemporary architectural design & digital engineering.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6">
              <button
                onClick={() => {
                  navigate('/style-guide');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                data-cursor="pointer"
                className="hover:text-black underline decoration-median-taupe transition-colors"
              >
                Style Guide
              </button>
              <span>•</span>
              <button
                onClick={() => {
                  navigate('/pricing');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                data-cursor="pointer"
                className="hover:text-black underline decoration-median-taupe transition-colors"
              >
                Licensing & Pricing
              </button>
              <span>•</span>
              <button
                onClick={() => {
                  navigate('/services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                data-cursor="pointer"
                className="hover:text-black underline decoration-median-taupe transition-colors"
              >
                Services
              </button>
              <span>•</span>
              <button
                onClick={() => {
                  navigate('/about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                data-cursor="pointer"
                className="hover:text-black underline decoration-median-taupe transition-colors"
              >
                About Monolith LK
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};
