'use client';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#36AAD9] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#8571F4] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-block">
            <div className="glass-effect px-6 py-2 rounded-full text-sm text-gray-300">
              🚀 AI-Powered Digital Marketing Solutions
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Transform Your Brand
            <br />
            With{' '}
            <span className="text-gradient">
              Digital Excellence
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            Full-cycle digital marketing agency specializing in data-driven strategies,
            cutting-edge AI solutions, and measurable results that accelerate your growth.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <button className="bg-gradient-to-r from-[#36AAD9] to-[#8571F4] px-8 py-4 rounded-full text-white font-semibold text-lg hover:shadow-2xl hover:shadow-primary/50 transform hover:scale-105 transition-all">
              Start Your Project
            </button>
            <button className="glass-effect px-8 py-4 rounded-full text-white font-semibold text-lg hover:bg-white/10 transition-all">
              View Our Work
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient">500+</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient">98%</div>
              <div className="text-gray-400">Client Satisfaction</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient">50+</div>
              <div className="text-gray-400">Team Experts</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient">24/7</div>
              <div className="text-gray-400">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
