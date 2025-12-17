import { CheckCircle } from 'lucide-react';

function Deliverables() {
  const deliverables = [
    'Industry-recognized certificate of completion',
    '5+ production-ready projects in your portfolio',
    'Resume and LinkedIn profile optimization',
    'Mock interview sessions with industry experts',
    'Access to exclusive job board with 100+ openings',
    'Lifetime access to course materials and updates',
    'Mentorship support for 6 months post-completion',
    'Community access with 1000+ alumni network'
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-white to-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <h2
              className="text-4xl md:text-5xl font-bold text-black mb-6"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              What You'll Get
            </h2>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Our comprehensive program provides everything you need to succeed in your tech career.
              From technical skills to career support, we've got you covered.
            </p>

            <div className="space-y-4">
              {deliverables.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                  style={{
                    animation: `fadeInLeft 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  {/* FOREST GREEN CHECK ICON */}
                  <div className="flex-shrink-0 w-6 h-6 bg-[#014421] rounded-full flex items-center justify-center mt-0.5">
                    <CheckCircle className="text-white" size={16} />
                  </div>

                  <p className="text-gray-700 font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="relative group">
            {/* FOREST GREEN GLOW */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#014421]/25 to-black/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />

            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Hackathon 1"
                className="rounded-xl shadow-lg w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
              <img
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Hackathon 2"
                className="rounded-xl shadow-lg w-full h-56 object-cover hover:scale-105 transition-transform duration-500 mt-8"
              />

              <img
                src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="College event 1"
                className="rounded-xl shadow-lg w-full h-56 object-cover hover:scale-105 transition-transform duration-500 -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="College event 2"
                className="rounded-xl shadow-lg w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Deliverables;
