import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 pb-32 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#3B9EFF]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#A855F7]/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#3B9EFF]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#3B9EFF]/20 rounded-full mb-8 border border-[#3B9EFF]/30">
          <span className="text-[#3B9EFF]">⚡</span>
          <span className="text-sm font-medium text-white">LOW-CODE DEVELOPER & AI MAKER</span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="text-white">Building the </span>
          <span className="gradient-text">Future of Web</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Crafting functional digital experiences with low-code tools and AI integration. 
          Specialized in Bubble.io, API integrations, and rapid prototyping to turn ideas into production-ready applications.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-8 py-4 bg-[#3B9EFF] text-white rounded-lg font-semibold hover:bg-[#2B8EEF] transition-colors flex items-center gap-2"
          >
            VIEW PROJECTS
          </a>
          <Link
            href="/contact"
            className="px-8 py-4 bg-transparent border-2 border-white/20 text-white rounded-lg font-semibold hover:border-white/40 hover:bg-white/5 transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
