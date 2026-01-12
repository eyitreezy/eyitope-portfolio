export default function FeaturedProjects() {
  const projects = [
    {
      title: "Lead Capture & Email Automation System",
      description: "Built a Bubble app that captures leads and conditionally subscribes users to ConvertKit based on consent. Automated email sequences and tagging workflows.",
      technologies: ["Bubble.io", "ConvertKit API", "Webhooks", "Automation"],
      image: "/project-lead-capture.jpg",
    },
    {
      title: "AI Page Summary Chrome Extension",
      description: "Built a Chrome extension that summarizes the current webpage using AI. Implemented content scripts, popup UI, and AI API integration.",
      technologies: ["Chrome Extension", "OpenAI API", "JavaScript", "AI"],
      image: "/project-ai-extension.jpg",
    },
    {
      title: "Diagnostic Form & Automation Tool",
      description: "Created a multi-step diagnostic form with conditional logic. Stored responses in a database and triggered follow-up actions.",
      technologies: ["Bubble.io", "Database", "Conditional Logic", "Workflows"],
      image: "/project-diagnostic.jpg",
    },
  ];

  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl md:text-6xl font-bold mb-16">
          <span className="text-white">Featured </span>
          <span className="gradient-text">Projects</span>
          <div className="h-1 w-24 bg-gradient-to-r from-[#3B9EFF] to-[#A855F7] mt-2"></div>
        </h2>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-black/50 rounded-xl p-6 border border-white/10 hover:border-[#3B9EFF]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,158,255,0.3)]"
            >
              {/* Project Image Placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-[#3B9EFF]/20 to-[#A855F7]/20 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-white/40 text-sm">Project Image</div>
              </div>

              {/* Project Info */}
              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">{project.description}</p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/80 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Icons */}
              <div className="flex items-center gap-3 mt-4">
                <button className="w-8 h-8 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10">
                  <svg className="w-4 h-4 text-white/60" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </button>
                <button className="w-8 h-8 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10">
                  <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
