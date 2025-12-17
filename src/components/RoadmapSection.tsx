import { CheckCircle } from 'lucide-react';

function RoadmapSection() {
  const weeks = [
    {
      week: 'Week 1',
      title: 'Fundamentals of Industry',
      items: [
        'Understanding IT industry ecosystem',
        'Programming basics & logic building',
        'Development workflow & version control introduction',
        'Basic hands-on practice & tasks'
      ]
    },
    {
      week: 'Week 2–5',
      title: 'Choose Your Tech Track and Learn',
      tracks: [
        {
          name: 'MERN Full Stack Development',
          duration: "4 Weeks",
          salary: "3 LPA - 12 LPA",
          tech: ['MongoDB','Express JS','React JS','Node JS']
        },
        {
          name: 'Java Full Stack Development',
          duration: "4 Weeks",
          salary: "3 LPA - 12 LPA",
          tech: ['React JS','Java','Spring']
        },
        {
  name: 'Cloud Computing',
  duration: "4 Weeks",
  salary: "3 LPA - 12 LPA",
  tech: ['AWS', 'Docker', 'CI/CD', 'DevOps Basics']
},

        {
          name: 'Software Testing & QA',
          duration: "4 Weeks",
          salary: "2 LPA - 7 LPA",
          tech: ['Selenium','JUnit','TestNG']
        },
        {
          name: 'Data Analytics',
          duration: "4 Weeks",
          salary: "2 LPA - 7 LPA",
          tech: ['Power BI','Tableau']
        },
        {
          name: 'Cybersecurity',
          duration: "4 Weeks",
          salary: "3 LPA - 10 LPA",
          tech: ['Kali Linux','Burp Suite','Wireshark']
        },
        {
          name: 'AI & Machine Learning',
          duration: "4 Weeks",
          salary: "4 LPA - 15 LPA",
          tech: ['Python','Numpy','Pandas','ML Models']
        }
      ]
    },
    {
      week: 'Week 6',
      title: 'Aptitude & Reasoning Training',
      items: [
        'Quantitative Aptitude',
        'Logical Reasoning',
        'Analytical Thinking',
        'Daily practice worksheets'
      ]
    },
    {
      week: 'Week 7–10',
      title: 'Real-Time Internship / Project Development',
      items: [
        'Complete industry-level project',
        'Weekly review & code evaluation',
        'Documentation and reporting',
        'Project demo and presentation',
        'GitHub portfolio building'
      ]
    },
    {
      week: 'Week 11',
      title: 'Interview Preparation',
      items: [
        'Mock technical rounds',
        'Coding challenges',
        'Group discussion practice',
        'HR interview preparation',
        'Resume and LinkedIn polishing'
      ]
    },
    {
      week: 'Final Stage',
      date: 'March 7th, 2026',
      title: 'Mega Placement Drive',
      items: [
        'Opportunities with top MNCs and startups',
        'Multiple interview rounds',
        'On-spot offer chances',
        'Career assistance and tracking'
      ]
    }
  ];

  return (
    <section id="roadmap" className="py-24 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12">
{/* Left Side Title */}
<div className="md:col-span-4 md:sticky md:top-32 h-fit">
  <h2
    className="text-4xl md:text-5xl font-bold text-black mb-6"
    style={{ fontFamily: 'Merriweather, serif' }}
  >
    110-Day Roadmap
  </h2>

  <p className="text-lg text-gray-700 leading-relaxed">
    Follow our structured roadmap designed to take you from beginner to job-ready.
  </p>

  <div className="mt-8 p-6 bg-white rounded-xl shadow-lg border-l-4 border-[#014421]">
    <p className="text-2xl font-bold text-[#014421] mb-2">16 Weeks</p>
    <p className="text-gray-600">Intensive Training Program</p>
  </div>

  {/* Book Slot Button */}
  <div className="mt-6">
    <button
      className="w-full md:w-auto px-8 py-3 bg-[#014421] text-white text-lg font-semibold rounded-lg 
      shadow-md hover:bg-black transition-all duration-300 hover:shadow-xl"
    >
      Book Slot Now
    </button>
  </div>
</div>


          {/* Right Side Weeks */}
          <div className="md:col-span-8 space-y-6">
            {weeks.map((weekData, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                style={{ animation: `fadeInRight 0.5s ease-out ${index * 0.1}s both` }}
              >
                <div className="flex items-start gap-4">

                  {/* Number Box */}
                  <div className="w-12 h-12 bg-[#014421] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm font-semibold text-[#014421] bg-green-50 px-3 py-1 rounded-full">
                        {weekData.week}
                      </span>
                      <h3 className="text-2xl font-bold">{weekData.title}</h3>
                    </div>

                    {/* Week Normal Items */}
                    {weekData.items && (
                      <ul className="space-y-2">
                        {weekData.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-700">
                            <CheckCircle className="text-[#014421]" size={20} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Week 2–5 Tech Track Cards */}
                    {weekData.tracks && (
                      <div className="grid sm:grid-cols-2 gap-6 mt-4">
                        {weekData.tracks.map((track, idx) => (
                          <div
                            key={idx}
                            className="p-6 rounded-xl border shadow hover:shadow-lg transition bg-white"
                          >
                            <span className="text-xs bg-green-50 text-[#014421] px-3 py-1 rounded-full font-semibold">
                              Option {idx + 1}
                            </span>

                            <h4 className="text-xl font-bold mt-3">{track.name}</h4>

                            <p className="text-sm text-gray-700 mt-2">
                              Duration: <b>{track.duration}</b>
                            </p>

                            <p className="text-sm text-gray-700">
                              Fresher Salary Range: <b>{track.salary}</b>
                            </p>

                            <p className="text-sm text-gray-700 mt-1">
                              Real-time Project Included
                            </p>

                            <div className="flex flex-wrap gap-2 mt-4">
                              {track.tech.map((t, x) => (
                                <span
                                  key={x}
                                  className="text-xs bg-gray-100 border px-2 py-1 rounded-md text-gray-700"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>

                            <button className="text-[#5A2CD4] font-medium mt-5 block">
                              View Curriculum →
                            </button>

                            <p className="text-xs font-semibold text-green-600 mt-2">
                              Seats Available
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default RoadmapSection;
