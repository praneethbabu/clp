function HiringCompanies() {
  const companies = [
    'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple',
    'Netflix', 'Adobe', 'Oracle', 'IBM', 'Salesforce',
    'Uber', 'Airbnb', 'Twitter', 'LinkedIn', 'Spotify'
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-green-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center">
          <h2
            className="text-4xl md:text-5xl font-bold text-black mb-6"
            style={{ fontFamily: 'Merriweather, serif' }}
          >
            Our Hiring Network
          </h2>
          <p className="text-xl text-gray-600">
            Join alumni working at the world's most innovative companies
          </p>
        </div>
      </div>

      {/* Scrolling Company Cards */}
      <div className="relative">
        <div className="flex animate-scroll">
          {[...companies, ...companies].map((company, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-4 w-64 h-32 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center group hover:scale-105"
              style={{
                boxShadow: "0 4px 20px rgba(1, 68, 33, 0.15)" // forest green shadow
              }}
            >
              <span className="text-2xl font-bold text-gray-800 group-hover:text-[#014421] transition-colors">
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-12 text-center">
        <p className="text-gray-600 text-lg">
          <span className="font-bold text-[#014421]">50+</span> Partner Companies and Growing
        </p>
      </div>
    </section>
  );
}

export default HiringCompanies;
