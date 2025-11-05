'use client';

export default function Partners() {
  const partners = [
    'Google Ads', 'Meta', 'TikTok', 'LinkedIn', 'Shopify',
    'HubSpot', 'Salesforce', 'WordPress', 'Amazon', 'Microsoft'
  ];

  return (
    <section className="py-16 px-6 border-y border-white/10">
      <div className="container mx-auto">
        <p className="text-center text-gray-400 mb-8 text-sm uppercase tracking-wider">
          Trusted Technology Partners
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="text-gray-500 hover:text-white transition-colors text-lg font-semibold"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
