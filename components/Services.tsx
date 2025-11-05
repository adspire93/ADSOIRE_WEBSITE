'use client';

export default function Services() {
  const services = [
    {
      icon: '🎯',
      title: 'Social Media Marketing',
      description: 'Strategic campaigns across all major platforms with data-driven targeting and creative content that converts.',
      features: ['Content Strategy', 'Community Management', 'Paid Advertising', 'Analytics & Reporting']
    },
    {
      icon: '🔍',
      title: 'Search Engine Optimization',
      description: 'Dominate search rankings with technical SEO, content optimization, and authority-building strategies.',
      features: ['Technical SEO', 'On-Page Optimization', 'Link Building', 'Local SEO']
    },
    {
      icon: '💡',
      title: 'Brand Strategy & Design',
      description: 'Create memorable brand identities that resonate with your audience and stand out in the market.',
      features: ['Brand Identity', 'Visual Design', 'Brand Guidelines', 'Positioning']
    },
    {
      icon: '🤖',
      title: 'AI-Powered Solutions',
      description: 'Leverage cutting-edge AI technology for automation, personalization, and data-driven decision making.',
      features: ['Marketing Automation', 'Predictive Analytics', 'Chatbots', 'Content Generation']
    },
    {
      icon: '📱',
      title: 'Content Marketing',
      description: 'Engaging content that tells your story, builds authority, and drives conversions across all channels.',
      features: ['Content Strategy', 'Copywriting', 'Video Production', 'Email Marketing']
    },
    {
      icon: '📊',
      title: 'Performance Marketing',
      description: 'ROI-focused campaigns with advanced tracking, optimization, and transparent reporting on all metrics.',
      features: ['PPC Management', 'Conversion Rate Optimization', 'A/B Testing', 'Analytics']
    }
  ];

  return (
    <section id="services" className="py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive digital marketing solutions tailored to your business goals
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="text-5xl mb-6">{service.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-4 group-hover:text-gradient transition-all">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-500">
                    <span className="text-[#36AAD9] mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
