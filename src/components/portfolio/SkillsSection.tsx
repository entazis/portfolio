import React from 'react';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';

interface Capability {
  icon: string;
  title: string;
  proof: string;
}

const capabilities: Capability[] = [
  {
    icon: '🛰️',
    title: 'Real-time distributed systems',
    proof: 'A Redis- and MQTT-based platform: Redis 10× faster, login from 10–20 s to 1–2 s.',
  },
  {
    icon: '🤖',
    title: 'Agentic AI systems',
    proof: 'MCP tools over MQTT, permission-bound tool reach, and personas that read photos and take calls.',
  },
  {
    icon: '🚀',
    title: 'Shipping under pressure',
    proof: 'Ran production on the dev server behind explicit guard rails; all 10 first-day user reports fixed the same day.',
  },
  {
    icon: '🤝',
    title: 'Leading people',
    proof: 'A distributed team of 5 across time zones, with weekly technical alignment and async stand-ups.',
  },
];

const stack = [
  'Node.js', 'TypeScript', 'NestJS', 'Redis', 'RediSearch', 'PostgreSQL', 'MongoDB', 'MQTT', 'Matrix', 'Synapse',
  'React', 'Next.js', 'Angular', 'Tailwind CSS', 'MCP', 'Claude Code', 'Playwright', 'Jest', 'Docker',
  'Prometheus', 'Grafana', 'GitHub Actions', 'OIDC', 'E2EE', 'JSON Schema', 'OpenEHR', 'HL7 v2', 'Tile38',
  'AWS', 'Python', 'Machine Learning',
];

const SkillsSection: React.FC = () => {
  const sectionRef = useSectionVisibility('skills');

  return (
    <section
      id="skills"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="section-padding bg-secondary/30"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">What I Bring</h2>
        <p className="section-subtitle">What I'm good at, and the proof.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((c, index) => (
            <div
              key={c.title}
              className="bg-card p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <span className="text-2xl" aria-hidden="true">{c.icon}</span>
              <h3 className="mt-3 mb-2 text-lg font-semibold text-primary">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.proof}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <h3 className="text-xl font-semibold text-primary mb-4">Stack I've shipped with</h3>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {stack.map(tech => (
              <span key={tech} className="text-sm px-3 py-1 border border-primary text-primary bg-transparent rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
