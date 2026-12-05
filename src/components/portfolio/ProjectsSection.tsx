import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import React from 'react';

interface Project {
  title: string;
  icon: string;
  duration: string;
  description: string;
  technologies: string[];
  keyAchievements: string[];
  githubUrl?: string;
}

const projects: Project[] = [
  {
    title: "Health-Screening Programme Live on beam.on",
    icon: "🩺",
    duration: "2026.10 - Present",
    description: "Took a national employee health-screening programme from a new app to production in startup mode, with AI personas as the interface for participants, reception staff and coordinators.",
    technologies: ["Product Delivery", "AI Personas", "Workflow Engines", "Incident Response", "Customer Collaboration", "Redis", "Matrix"],
    keyAchievements: [
      "Readiness review with none of 17 requirements done on 15 Oct; live on 20 Nov, first exam day on 23 Nov",
      "877 participants self-registered across 48 sites in two weeks, on a 576-org client tree covering about 20,000 employees",
      "Reception persona reads ID-card and blood-pressure-monitor photos and records each arrival behind one confirmation (tap, typed, voice or on a call)",
      "Ran production on the development host to make the date: throttled agent test runs, quiet-window restarts, exam-morning change freeze",
      "All 10 user reports of the first exam day resolved the same day; interim programme coordinator with the client",
    ]
  },
  {
    title: "AI Watch Loop - Personas Monitored and Fixed by AI",
    icon: "👁️",
    duration: "2026.11 - Present",
    description: "AI sessions watch the live conversations between users and the AI personas and turn every misunderstanding or bug into a fix that ships the same day.",
    technologies: ["AI Ops", "Agent Orchestration", "Human-in-the-Loop", "Observability", "Product Feedback Loops"],
    keyAchievements: [
      "A coordinator session starts one watcher session per exam room every exam morning, with ID-redacting read tools",
      "Finding → issue → PR → review → merge → live in a quiet window; merges and restarts need human approval",
      "95 issues and PRs in five exam days, 62 merged fixes, median 42 minutes from PR opened to merged",
      "Examples: photos of two people paired into one arrival fixed in ~50 minutes; an ignored typed vital sign fixed in ~16",
    ]
  },
  {
    title: "BeamBot - Agentic AI Assistant on the Platform",
    icon: "🤖",
    duration: "2026.06 - Present",
    description: "Designed and shipped an AI agent that lives inside the platform's messaging layer and acts on user data through permission-bound tools.",
    technologies: ["AI Engineering", "Agentic Systems", "MCP", "MQTT", "Prompt Engineering", "Access Control", "NestJS"],
    keyAchievements: [
      "Designed the agentic loop with conversational memory, personas, and user identification by name",
      "Implemented MCP tools over MQTT with broad tool reach gated by connection-bound ACLs",
      "Built AdminAI: admin functions driven through chat, plus agent-generated custom widgets",
      "Added _ai metadata to data model schemas and agent/tool input-output validation",
      "App-owned personas (workflow, survey, booking setup), file attachments with sealed keys, and e2e tests for the personas",
      "Personas in voice and video calls: Hungarian speech recognition at 5.86% WER, call join cut from 6.5 s to 2.2 s",
    ]
  },
  {
    title: "AI Ops - Autonomous Engineering Routines",
    icon: "🔁",
    duration: "2026.05 - Present",
    description: "Turned AI-assisted development into an operating model: agents run scheduled engineering routines, open pull requests, and merge them behind validation gates.",
    technologies: ["AI Ops", "Agent Orchestration", "CI/CD", "Playwright", "Spec-Driven Development", "Developer Experience"],
    keyAchievements: [
      "Daily routines for e2e regression, code quality, security auto-fix, bug bounty, and docs consistency",
      "Spec-first PRD process and agent skills, including Playwright browser testing to close the loop",
      "Cross-server agent communication, sub-agent parallelization, and auto-merge of agent PRs",
      "Validation pipeline runtime reduced from 40 to 10 minutes; a multi-persona agent team reviews PRs from different angles",
      "Notion retired for GitHub Issues: 2,026 PRs merged from my account in the following 80 days",
      "Nine review agents and a verifier reviewed a 1,531-file merge when the CI review lane could not; every routine runs from host crontabs with a cost ledger",
      "Nine of fifteen core concepts reached their final form in nine months, against six in the previous four years",
    ]
  },
  {
    title: "Matrix Integration & Element Widget Framework",
    icon: "💬",
    duration: "2026.03 - 2026.10",
    description: "Adopted the Matrix protocol as the messaging backbone and turned the Element client into an extensible application shell for the platform.",
    technologies: ["Matrix", "Synapse", "OIDC", "E2EE", "Widget SDK", "Real-Time Systems", "TypeScript"],
    keyAchievements: [
      "Custom matrix-bridge with Synapse, Matrix Authentication Service, and centralized OIDC auth",
      "End-to-end encryption, key management, external invitations, and Google/GitHub login",
      "Element IoT widget framework: lifecycle SDK, per-page instances, roles mapped to Power Levels",
      "Maps shipped as the first widget with time-series support",
      "Org Spaces and page graph, platform cut-over to Synapse, beamgate room gate, and message attachments with sealed file keys",
    ]
  },
  {
    title: "Platform v3.0 Finalization & v3.1 Evolution",
    icon: "🚀",
    duration: "2026.02 - 2026.10",
    description: "Completed the v3.0 core migration and evolved it into v3.1 with runtime-extensible data models and app-owned contracts.",
    technologies: ["Architecture", "NestJS", "Redis", "JSON Schema", "Multi-Tenancy", "SDK Design", "Performance"],
    keyAchievements: [
      "Migrated all core services to 3.0 and split query handling into BDS and orchestrator services",
      "Dynamic app schema and object-type injection with locking for concurrent schema changes",
      "Published 2 SDK npm packages; apps now export their own contracts",
      "Login/registration latency reduced from 10-20s to 1-2s; dynamic SMS provider routing",
      "Horizontal scaling of the BDS service, 10× Redis performance, app install authorization, per-service broker identity",
    ]
  },
  {
    title: "Org Identity, Hierarchy & Spaces",
    icon: "🏢",
    duration: "2026.09 - 2026.10",
    description: "Redefined who a connection belongs to and how organisations nest, so that apps, Spaces and permissions follow the org tree.",
    technologies: ["Identity", "Access Control", "Multi-Tenancy", "Matrix", "Data Modeling", "NestJS"],
    keyAchievements: [
      "A connection is a device session: one per Matrix device, with org-scoped connections and capabilities",
      "Org tree and hierarchical org auth: login walks the tree, ancestor admins admitted, inheritance repaired by a leased sweep",
      "Hierarchy mapped onto Matrix: org Spaces, nested sub-Spaces, org pages and the page graph",
    ]
  },
  {
    title: "Workflow Engine & Booking",
    icon: "📅",
    duration: "2026.09 - 2026.10",
    description: "Built a general workflow engine on the platform and used it to ship booking as the first customer-facing programme.",
    technologies: ["Workflow Engines", "Domain Modeling", "Product Delivery", "AI Personas", "NestJS", "TypeScript"],
    keyAchievements: [
      "Run lifecycle and case engine: sub-workflow runs, repeats, escalations, directives, a page and conversation per run",
      "Survey as a workflow extension, workflow authoring, content i18n, and a workflow persona in BeamBot",
      "Booking v0 to M1 inside a programme workflow: readiness gate, run per participant, tick-based reminders",
      "PREMUSZ beta: passwordless SMS invites, participant import, reminders up to 31 days, exception desk and rating tool",
    ]
  },
  {
    title: "Healthcare Interoperability - OpenEHR & HL7 v2",
    icon: "🩺",
    duration: "2026.08 - 2026.09",
    description: "Built the first healthcare application on the platform using open clinical standards.",
    technologies: ["OpenEHR", "HL7 v2", "Interoperability", "API Design"],
    keyAchievements: [
      "Designed and implemented the OpenEHR app and API",
      "Implemented HL7 v2 message handling",
      "Opened the platform to clinical integrations without per-customer data models",
    ]
  },
  {
    title: "Core v3.0 Architecture & Permission System",
    icon: "🧩",
    duration: "2025.11 - 2026.01",
    description: "Defined and implemented foundational architectural changes for the next major platform version, focusing on permissions, schema lifecycle, and service boundaries.",
    technologies: ["Architecture Design", "Access Control", "NestJS", "Redis", "TypeScript", "Strategy Pattern"],
    keyAchievements: [
      "Designed hierarchical permissions across data paths, endpoints, and applications",
      "Split core responsibilities into domain-focused services",
      "Refactored schema access with strategy patterns (MQTT vs direct Redis)",
      "Improved platform security and reduced architectural coupling",
    ]
  },
  {
    title: "Dynamic Schema Lifecycle & Index Management",
    icon: "🧬",
    duration: "2025.10 - 2025.12",
    description: "Reworked how schemas are loaded, validated, indexed, and evolved at runtime across partitions to reduce manual maintenance and improve correctness.",
    technologies: ["JSON Schema", "Dynamic Indexing", "Redis", "Data Modeling", "Testing Automation"],
    keyAchievements: [
      "Implemented dynamic schema loading per partition",
      "Automated index and trigger generation directly from model schemas",
      "Enabled schema-change reinitialization flows with test coverage",
      "Reduced manual schema maintenance while improving query performance",
    ]
  },
  {
    title: "MCP Server Customization & AI Tooling Integration",
    icon: "🧠",
    duration: "2025.09 - 2025.11",
    description: "Extended MCP tooling to match internal service patterns, exposing structured metadata and enabling safe AI-agent interaction with core services.",
    technologies: ["MCP", "AI Tooling", "API Design", "Developer Experience", "Automation"],
    keyAchievements: [
      "Built a custom MCP implementation tailored to internal service patterns",
      "Exposed structured endpoint metadata (schemas, I/O contracts)",
      "Enabled AI agents to safely interact with live core services",
      "Standardized AI-agent documentation and usage rules",
    ]
  },
  {
    title: "Deployment Protocol & Security Hardening",
    icon: "🔒",
    duration: "2025.09",
    description: "Unified all repositories under BeamLive GitHub organization and established robust deployment practices with comprehensive review processes.",
    technologies: ["DevOps", "Security", "CI/CD", "Release Management", "GitHub", "Policy Design"],
    keyAchievements: [
      "Designed comprehensive deployment policy with review and staging process",
      "Introduced technical and security reviews before production deployments",
      "Established clear guidelines for code quality and security standards",
      "Enhanced system security and deployment reliability through standardized processes",
    ]
  },
  {
    title: "MCP Server Integration",
    icon: "🤖",
    duration: "2025.08",
    description: "Deployed Model-Context Protocol servers to enable AI agents to interact with core services and automate development workflows.",
    technologies: ["AI Agents", "MCP", "API Integration", "Automation", "Protocol Design"],
    keyAchievements: [
      "Integrated MCP servers with existing infrastructure",
      "Experimented with autonomous agents for testing and development tasks",
      "Enabled AI-driven automation for routine development operations",
      "Created foundation for AI-assisted development workflows",
    ]
  },
  {
    title: "Dynamic Model Loading & Schema Generation",
    icon: "🔄",
    duration: "2025.07 - 2025.10",
    description: "Developed runtime schema system for Beam's dynamic data models, unifying metadata and automating schema management across all services.",
    technologies: ["JSON Schema", "Runtime Validation", "NestJS", "TypeScript", "Automation", "Redis"],
    keyAchievements: [
      "Merged all entity model types into unified schema with metadata",
      "Implemented runtime JSON Schema generation and dynamic loading",
      "Automated database index, trigger, and validation schema generation",
      "Drastically reduced schema maintenance time and improved consistency",
    ]
  },
  {
    title: "Beam Live Monorepo & DevOps Ecosystem",
    icon: "📦",
    duration: "2025.07 - 2025.09",
    description: "Consolidated 15+ repositories into single Beam Live Core Monorepo with full version history preservation and enhanced developer productivity.",
    technologies: ["Monorepo", "DevOps", "Prometheus", "AI Agents", "NestJS", "TypeScript", "GitHub Actions"],
    keyAchievements: [
      "Migrated 6,674 commits with full version history preservation",
      "Achieved 5x productivity increase through AI-assisted code migration",
      "Introduced Prometheus monitoring for comprehensive observability",
      "Simplified maintenance and unified development workflow",
    ]
  },
  {
    title: "Beam v2.2 Migration & System Stabilization",
    icon: "⚙️",
    duration: "2025.03 - 2025.08",
    description: "Directed large-scale migration project enhancing scalability, testing, and deployment consistency across all core services.",
    technologies: ["Microservices", "NestJS", "Redis", "CI/CD", "Testing Automation", "Integration Testing", "Jest"],
    keyAchievements: [
      "Oversaw multiple service migrations (connector, authenticator, notification, CUDB)",
      "Created 20+ integration tests per service improving reliability",
      "Established AI-assisted development guidelines and team stand-ups",
      "Successfully migrated all services with improved stability and coverage",
    ]
  },
  {
    title: "AI-Assisted Development & Team Management",
    icon: "👥",
    duration: "2025.02 - 2025.10",
    description: "Integrated AI tools into daily workflows, enabling automated code review and refactoring while managing distributed team of 5 developers.",
    technologies: ["Leadership", "AI Tooling", "Remote Team Management", "Process Automation", "Mentorship"],
    keyAchievements: [
      "Set up AI tools budget and rules for AI agent usage",
      "Implemented AI-driven code review processes and debugging workflows",
      "Mentored developers in AI-assisted development practices",
      "Dramatically improved team productivity and code quality",
    ]
  },
  {
    title: "Nano-Service Engine & Editor",
    icon: "🏗️",
    duration: "2022.08 - 2023.02",
    description: "Developed a comprehensive nano-service engine enabling downtime-free feature creation with a visual editor for workflow management.",
    technologies: ["TypeScript", "NestJS", "Redis", "MQTT", "JSON Schema", "React"],
    keyAchievements: [
      "Enabled workflow development without traditional IDE complexity",
      "Created TypeScript support in workflow IDE",
      "Managed thousands of active workflows with performance optimization",
      "Separated core backend functions from business logic",
    ]
  },
  {
    title: "Live 2.2 - System Restructuring",
    icon: "⚡",
    duration: "2022.11 - 2024.10",
    description: "Comprehensive restructuring and enhancement of software platform transitioning from Postgres to Redis for improved performance.",
    technologies: ["Redis", "JSON Schema", "Multi-tenancy", "React", "TypeScript"],
    keyAchievements: [
      "Transitioned from Postgres to Redis for enhanced speed",
      "Developed multi-tenant architecture for per-customer functions",
      "Created development tools for custom feature functions",
      "Managed 25-30 repositories with coordinated refactoring",
    ]
  },
  {
    title: "Location Service & Geofencing Evolution",
    icon: "🗺️",
    duration: "2022.04 - 2024.03",
    description: "Evolved from basic location storage to real-time geofencing with advanced spatial queries and dynamic geofence management.",
    technologies: ["Redis", "Tile38", "GeoJSON", "RediSearch", "MongoDB", "MQTT"],
    keyAchievements: [
      "Implemented real-time processing with device-to-service communication",
      "Added polygon support and advanced geospatial queries",
      "Integrated Tile38 for efficient dynamic geofences",
      "Eliminated legacy dependencies and redundant data handling",
    ]
  },
  {
    title: "Horizontal Scaling Architecture",
    icon: "🔄",
    duration: "2023.11 - 2024.01",
    description: "Enhanced service scalability through horizontal scaling using MQTT load balancing and message queues.",
    technologies: ["MQTT v5", "Node.js", "Message Queues", "Load Balancing"],
    keyAchievements: [
      "Implemented MQTT shared subscriptions for load balancing",
      "Simplified codebase significantly with direct MQTT approach",
      "Used round-robin algorithm for efficient load distribution",
      "Replaced separate controller/service architecture",
    ]
  },
  {
    title: "CI/CD and Testing Framework",
    icon: "🔧",
    duration: "2024.03 - 2024.10",
    description: "Established comprehensive CI/CD pipeline with automated testing framework for integration tests.",
    technologies: ["GitHub Actions", "Jest", "Redis", "MQTT", "Integration Testing"],
    keyAchievements: [
      "Created proof of concept for complete CI/CD flow",
      "Automated Redis and MQTT setup in GitHub workflows",
      "Developed framework for MQTT request/response testing",
      "Shifted from manual to automated testing practices",
    ]
  },
  {
    title: "Customer Churn Prediction ML System",
    icon: "🤖",
    duration: "2017.06 - 2018.01",
    description: "Built predictive machine learning system to identify users at risk of churning with automated retention emails.",
    technologies: ["R", "Machine Learning", "Node.js", "MongoDB", "AWS", "Neural Networks"],
    keyAchievements: [
      "Achieved two-thirds accuracy in churn prediction",
      "Significantly outperformed random selection",
      "Automated retention email system via Intercom",
      "Explored neural networks for enhanced accuracy",
    ],
    githubUrl: "https://github.com/entazis/churnacle-node"
  },
];

const ProjectsSection: React.FC = () => {
  const sectionRef = useSectionVisibility('projects');

  return (
    <section
      id="projects"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="section-padding bg-secondary/30"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Key Projects</h2>
        <p className="section-subtitle">
          Highlighting significant projects that showcase technical expertise and innovation in scalable system design.
        </p>
        <div className="grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-card p-6 rounded-lg shadow-lg flex flex-col hover:shadow-xl transition-shadow duration-300 animate-fade-in-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3 flex-shrink-0">{project.icon}</span>
                <div>
                  <h3 className="text-xl font-semibold text-primary">{project.title}</h3>
                  <p className="text-sm text-accent font-mono">{project.duration}</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-4 flex-grow">{project.description}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-foreground mb-2">Key Achievements:</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-xs">
                  {project.keyAchievements.slice(0, 3).map((ach, i) => <li key={i}>{ach}</li>)}
                  {project.keyAchievements.length > 3 && <li>And more...</li>}
                </ul>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-foreground mb-2">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">{tech}</span>
                  ))}
                </div>
              </div>

              {project.githubUrl && (
                <div className="mt-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-accent hover:text-primary transition-colors"
                  >
                    <span className="mr-1">🔗</span> View on GitHub
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <p className="text-muted-foreground mb-4">
            These represent key highlights from my professional journey. Each project involved complex technical challenges
            and delivered measurable business impact.
          </p>
          <p className="text-sm text-muted-foreground">
            Want to see more projects or discuss technical details? Feel free to reach out!
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
