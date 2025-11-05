'use client';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc',
      content: 'ADOSIRE transformed our digital presence completely. Their AI-powered approach increased our lead generation by 300% in just 6 months.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Director, RetailPro',
      content: 'The team\'s expertise in social media marketing is unmatched. They understand our brand and consistently deliver results that exceed expectations.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, WellnessHub',
      content: 'Working with ADOSIRE has been a game-changer. Their strategic approach and transparent reporting give us confidence in every campaign.',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Don't just take our word for it - hear from the businesses we've helped grow
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="border-t border-white/10 pt-4">
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-gray-400">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
