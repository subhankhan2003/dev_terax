import { Search, Palette, Code, Rocket, TrendingUp } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: Search,
      title: 'Discover',
      description: 'Understanding your business goals and challenges',
    },
    {
      icon: Palette,
      title: 'Design',
      description: 'Creating intuitive and beautiful user experiences',
    },
    {
      icon: Code,
      title: 'Develop',
      description: 'Building robust and scalable solutions',
    },
    {
      icon: Rocket,
      title: 'Deploy',
      description: 'Launching your product to the world',
    },
    {
      icon: TrendingUp,
      title: 'Scale',
      description: 'Growing and optimizing for success',
    },
  ];

  return (
    <section id="process" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
            <span className="text-cyan-400 text-sm font-medium">OUR PROCESS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
            How We Work
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A proven methodology that delivers exceptional results
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500/20 via-cyan-500/50 to-cyan-500/20 transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:-translate-y-2">
                  <div className="relative">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <step.icon className="w-8 h-8 text-cyan-400" />
                    </div>

                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-cyan-500 text-white flex items-center justify-center text-sm font-bold shadow-[0_0_20px_rgba(34,211,238,0.6)]">
                      {index + 1}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 text-center group-hover:text-cyan-400 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-gray-400 text-sm text-center">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-500 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </section>
  );
};

export default Process;
