import { BookOpen, Code, Rocket, Briefcase } from 'lucide-react';

function ProgramStructure() {
  const phases = [
    {
      icon: BookOpen,
      phase: 'Phase 1',
      title: 'Fundamentals',
      duration: '3 Weeks',
      description: 'Master the core concepts of programming, data structures, and algorithms',
      highlights: ['JavaScript ES6+', 'HTML5 & CSS3', 'Git & GitHub', 'Problem Solving']
    },
    {
      icon: Code,
      phase: 'Phase 2',
      title: 'Frontend Development',
      duration: '3 Weeks',
      description: 'Build modern, responsive user interfaces with React and TypeScript',
      highlights: ['React & Hooks', 'TypeScript', 'Tailwind CSS', 'State Management']
    },
    {
      icon: Rocket,
      phase: 'Phase 3',
      title: 'Backend & Database',
      duration: '3 Weeks',
      description: 'Create scalable server-side applications and manage databases',
      highlights: ['Node.js & Express', 'PostgreSQL', 'REST APIs', 'Authentication']
    },
    {
      icon: Briefcase,
      phase: 'Phase 4',
      title: 'Interview Prep',
      duration: '3 Weeks',
      description: 'Polish your skills and prepare for technical interviews',
      highlights: ['System Design', 'Mock Interviews', 'Resume Building', 'Soft Skills']
    }
  ];

  return (
    <section id="program" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold text-black mb-6"
            style={{ fontFamily: 'Merriweather, serif' }}
          >
            Program Structure
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A carefully designed 4-phase curriculum that takes you from basics to job-ready
          </p>
        </div>

        <div className="relative">
          
          {/* Vertical Timeline Line (Green Gradient) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#014421] via-green-400 to-[#014421] transform -translate-x-1/2 hidden md:block" />

          {/* Phases */}
          <div className="space-y-16">
            {phases.map((phase, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
                }}
              >
                {/* TEXT BLOCK */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>

                  {/* Phase Badge */}
                  <div className="inline-block bg-[#014421] text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
                    {phase.phase}
                  </div>

                  <h3 className="text-3xl font-bold text-black mb-2">{phase.title}</h3>

                  {/* Duration (Green) */}
                  <p className="text-[#014421] font-semibold mb-4">{phase.duration}</p>

                  <p className="text-gray-700 mb-4 leading-relaxed">{phase.description}</p>

                  {/* Highlights */}
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                    {phase.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="bg-green-50 text-[#014421] px-3 py-1 rounded-lg text-sm font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ICON CIRCLE */}
                <div className="relative z-10">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#014421] to-[#01371C] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300">
                    <phase.icon className="text-white" size={40} />
                  </div>
                </div>

                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProgramStructure;
