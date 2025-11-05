'use client';

export default function Industries() {
  const industries = [
    {
      name: 'E-Commerce & Retail',
      description: 'Drive sales and build customer loyalty',
      icon: '🛍️'
    },
    {
      name: 'Technology & SaaS',
      description: 'Scale your user acquisition',
      icon: '💻'
    },
    {
      name: 'Healthcare & Wellness',
      description: 'Connect with patients and grow trust',
      icon: '⚕️'
    },
    {
      name: 'Finance & FinTech',
      description: 'Build authority and compliance',
      icon: '💰'
    },
    {
      name: 'Real Estate',
      description: 'Generate qualified leads',
      icon: '🏢'
    },
    {
      name: 'Education & E-Learning',
      description: 'Attract and engage students',
      icon: '📚'
    }
  ];

  return (
    <section id="industries" className="py-24 px-6 bg-black/30">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Industries We <span className="text-gradient">Serve</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Specialized expertise across diverse sectors with proven track records
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group gradient-border rounded-xl p-8 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4">{industry.icon}</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-gradient transition-all">
                {industry.name}
              </h3>
              <p className="text-gray-400 text-sm">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
