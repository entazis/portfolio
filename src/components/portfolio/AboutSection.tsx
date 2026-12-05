import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import React from 'react';
import OptimizedImage from './OptimizedImage';

const AboutSection: React.FC = () => {
  const sectionRef = useSectionVisibility('about');

  return (
    <section
      id="about"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="section-padding bg-background"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          My journey in tech, driven by curiosity and a passion for impact.
        </p>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="animate-fade-in-up relative" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <OptimizedImage
                src="/information_technology_2-800.jpg"
                alt="Information Technology - Modern workspace with coding and development tools"
                className="rounded-lg shadow-xl w-full h-auto aspect-video"
                sizes={{
                  webp: {
                    desktop: '/information_technology_2-800.webp',
                    mobile: '/information_technology_2-400.webp'
                  },
                  jpg: {
                    desktop: '/information_technology_2-800.jpg',
                    mobile: '/information_technology_2-400.jpg'
                  }
                }}
                loading="lazy"
                fetchPriority="low"
              />
              <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">8+</div>
                <div className="text-xs">Years Experience</div>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl font-bold text-primary mb-1">36 days</div>
                <div className="text-sm text-muted-foreground">Readiness Review to Production</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl font-bold text-primary mb-1">5x</div>
                <div className="text-sm text-muted-foreground">Productivity Gains</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl font-bold text-primary mb-1">11×</div>
                <div className="text-sm text-muted-foreground">Test Suite Growth in 9 Months</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl font-bold text-primary mb-1">2,026</div>
                <div className="text-sm text-muted-foreground">PRs Merged in 80 Days</div>
              </div>
            </div>
          </div>
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-3">Who I Am</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm a tech lead who builds with <strong className="text-foreground">AI agents as teammates</strong>.
                Last month that meant taking a national health-screening programme from &ldquo;nothing finished&rdquo;
                to live in <strong className="text-foreground">36 days</strong>, with AI personas at the front desk.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-3">What I Do</h3>
              <ul className="space-y-2 text-muted-foreground leading-relaxed">
                <li>
                  <strong className="text-foreground">Agentic systems:</strong> AI personas people talk to by chat, voice and photo.
                </li>
                <li>
                  <strong className="text-foreground">AI Ops:</strong> agents test, fix and ship behind validation gates. 2,026 PRs in 80 days.
                </li>
                <li>
                  <strong className="text-foreground">Team leadership:</strong> a small distributed team, with the trade-offs made explicit.
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-3">Beyond Code</h3>
              <p className="text-muted-foreground leading-relaxed">
                Before code, I trained trainers and ran a volunteer university as its CEO. I still reach for
                nonviolent communication when a conversation gets hard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
