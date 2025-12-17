import { useState } from 'react';

interface AboutItem {
  id: number;
  image: string;
  title: string;
  description: string;
}

const aboutItems: AboutItem[] = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
    title: "Our Mission",
    description: "We're committed to transforming lives through quality education. Our mission is to bridge the gap between academic learning and industry demands, ensuring every student is equipped with skills that matter in the real world."
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
    title: "Our Team",
    description: "Founded by industry veterans with combined 50+ years of experience at leading tech companies including Google, Microsoft, and Amazon. Our team is dedicated to mentoring the next generation of innovators and problem-solvers."
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=1200",
    title: "Our Impact",
    description: "With 5,000+ graduates placed in top companies, we've built a community that continues to grow and thrive. Our alumni work at companies like Google, Apple, Meta, and countless startups shaping the future of technology."
  },
  {
    id: 4,
    image: "https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=1200",
    title: "Our Values",
    description: "Excellence, integrity, and innovation drive everything we do. We believe in transparency, continuous learning, and creating an environment where everyone can reach their full potential and make a meaningful impact."
  }
];

export default function AboutSection() {
  const [selectedItem, setSelectedItem] = useState<number>(1);

  const selected = aboutItems.find(i => i.id === selectedItem) || aboutItems[0];

  return (
    <section className="min-h-screen font-[Merriweather] bg-gradient-to-br from-[#0a2f1f] via-[#011f14] to-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            About Us
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Learn our story, mission, and the values that drive us to create excellence in education
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Left - About Buttons */}
          <div className="w-full lg:w-2/5 space-y-4">
            {aboutItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item.id)}
                className={`
                  w-full bg-white rounded-2xl p-6 text-left
                  transition-all duration-500 ease-out
                  hover:shadow-2xl hover:-translate-y-1
                  ${selectedItem === item.id
                    ? 'translate-x-5 scale-105 shadow-2xl ring-2 ring-[#013220] ring-offset-4 ring-offset-[#013220]'
                    : 'opacity-70 hover:opacity-90 shadow-lg'
                  }
                `}
              >
                <div className="flex items-center gap-4">
                  <div className={`
                    w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold transition-colors duration-300
                    ${selectedItem === item.id
                      ? 'bg-[#013220] text-white'
                      : 'bg-gray-100 text-[#013220]'
                    }
                  `}>
                    {item.id}
                  </div>
                  <div className="flex-1">
                    <h3 className={`
                      text-xl font-bold transition-colors duration-300
                      ${selectedItem === item.id
                        ? 'text-black'
                        : 'text-gray-800'
                      }
                    `}>
                      {item.title}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right - Detail View */}
          <div className="w-full lg:w-3/5">
            <div
              key={selected.id}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl animate-fade-in"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
                    {selected.title}
                  </h3>
                </div>
              </div>

              <div className="p-8">
                <p className="text-gray-700 text-lg leading-relaxed">
                  {selected.description}
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <button className="px-8 py-3 bg-[#013220] text-white rounded-lg font-semibold hover:bg-black transition-colors duration-300 shadow-lg hover:shadow-xl">
                    Learn More
                  </button>
                  <button className="px-8 py-3 border-2 border-[#013220] text-[#013220] rounded-lg font-semibold hover:bg-[#013220] hover:text-white transition-colors duration-300">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
