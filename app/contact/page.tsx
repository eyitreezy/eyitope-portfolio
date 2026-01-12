import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3B9EFF]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#A855F7]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#3B9EFF]/3 to-[#A855F7]/3 rounded-full blur-3xl"></div>
      </div>

      <Navigation />
      
      <section className="pt-32 pb-32 px-6 min-h-screen flex items-center relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Column - Information */}
            <div className="flex flex-col justify-center">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="text-white">Let's Build the </span>
                <span className="gradient-text">Future</span>
                <span className="text-[#A855F7]"> Together</span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
                Have a project in mind? I'm available for freelance work and collaborations. 
                Let's discuss how we can bring your vision to life with cutting-edge tech.
              </p>

              {/* Contact Cards */}
              <div className="space-y-4">
                <a
                  href="mailto:eyitopedaniel1@gmail.com"
                  className="flex items-center gap-4 p-5 bg-black/40 rounded-xl gradient-border hover:shadow-[0_0_20px_rgba(59,158,255,0.3)] transition-all group"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-lg gradient-bg flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white/60 text-sm mb-1 font-medium">Email</div>
                    <div className="text-white font-semibold">eyitopedaniel1@gmail.com</div>
                  </div>
                </a>

                <a
                  href="https://linkedin.com/in/eyitope-asegbeloyin-2750b416b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-black/40 rounded-xl gradient-border hover:shadow-[0_0_20px_rgba(59,158,255,0.3)] transition-all group"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-lg gradient-bg flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-white/60 text-sm mb-1 font-medium">LinkedIn</div>
                    <div className="text-white font-semibold">linkedin.com/in/eyitope-asegbeloyin-2750b416b</div>
                  </div>
                </a>

                <a
                  href="https://x.com/EyitopeDan10936"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-black/40 rounded-xl gradient-border hover:shadow-[0_0_20px_rgba(59,158,255,0.3)] transition-all group"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-lg gradient-bg flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-white/60 text-sm mb-1 font-medium">Twitter</div>
                    <div className="text-white font-semibold">@EyitopeDan10936</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="flex items-center">
              <div className="gradient-border rounded-2xl p-8 lg:p-10 bg-black/40 w-full glow-effect relative">
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-white mb-3 font-semibold text-sm">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#3B9EFF] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-white mb-3 font-semibold text-sm">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#3B9EFF] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white mb-3 font-semibold text-sm">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#3B9EFF] transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-white text-black rounded-lg font-semibold hover:bg-white/90 transition-colors flex items-center justify-center gap-2 text-base"
                  >
                    Send Message
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
