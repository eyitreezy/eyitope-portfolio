export default function AboutMe() {
  const skills = [
    {
      title: "Low-Code Development",
      icon: "⚡",
      technologies: ["Bubble.io", "Workflow Automation", "Rapid Prototyping", "No-Code Tools"],
    },
    {
      title: "API Integration",
      icon: "🔌",
      technologies: ["REST APIs", "Webhooks", "ConvertKit", "Stripe", "CRM Integration"],
    },
    {
      title: "AI Development",
      icon: "🤖",
      technologies: ["OpenAI API", "Cursor", "AI Agents", "Prompt Engineering", "AI Automation"],
    },
    {
      title: "Languages & Tools",
      icon: "💻",
      technologies: ["JavaScript", "Python", "Chrome Extensions", "Automation", "Workflows"],
    },
  ];

  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl md:text-6xl font-bold mb-16">
          <span className="text-white">About </span>
          <span className="gradient-text">Me</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Description */}
          <div>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              I'm a low-code developer passionate about turning ideas into functional applications quickly. 
              With 3 years of experience building production applications using Bubble.io, APIs, and workflow automation, 
              I specialize in rapid prototyping and shipping usable products without heavy traditional coding.
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Recently, I've been exploring AI development and AI-powered tools. I build simple AI agents, 
              automation workflows, and AI-enhanced products using APIs and tools like Cursor, OpenAI, and no-code/low-code platforms. 
              My focus is on practical solutions that deliver real value.
            </p>

            {/* Stats */}
            <div className="flex gap-6">
              <div className="bg-black/50 rounded-xl p-6 border border-white/10">
                <div className="text-3xl font-bold gradient-text mb-1">3+</div>
                <div className="text-white/60 text-sm">Years Exp.</div>
              </div>
              <div className="bg-black/50 rounded-xl p-6 border border-white/10">
                <div className="text-3xl font-bold gradient-text mb-1">10+</div>
                <div className="text-white/60 text-sm">Projects</div>
              </div>
            </div>
          </div>

          {/* Right Column - Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-black/50 rounded-xl p-6 border border-white/10 hover:border-[#3B9EFF]/50 transition-all"
              >
                <div className="text-3xl mb-3">{skill.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-3">{skill.title}</h3>
                <ul className="space-y-2">
                  {skill.technologies.map((tech, techIndex) => (
                    <li key={techIndex} className="text-sm text-white/70">
                      • {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
