import { Check, X, Sparkles } from 'lucide-react';

export default function Comparison() {

  const typicalPrograms = [
    { feature: "Basic Technical Training Only", included: true },
    { feature: "Theory-Based Learning", included: true },
    { feature: "Limited Project Experience", included: true },
    { feature: "Generic Resume Templates", included: true },
    { feature: "Self-Preparation for Interviews", included: true },
    { feature: "Real-Time Industry Projects", included: false },
    { feature: "Aptitude & Reasoning Training", included: false },
    { feature: "Professional Communication Skills", included: false },
    { feature: "Portfolio & GitHub Building", included: false },
    { feature: "Mock Interviews & GD Training", included: false },
    { feature: "Salary Negotiation Training", included: false },
    { feature: "Guaranteed Placement Drive", included: false },
    { feature: "7+ Company Interviews Assured", included: false },
    { feature: "End-to-End Mentorship", included: false },
  ];

  const ourProgram = [
    { feature: "Core Programming Skills with AI", included: true },
    { feature: "Hands-on Industry Projects", included: true },
    { feature: "4-Week Real-Time Internship", included: true },
    { feature: "Aptitude & Logical Reasoning", included: true },
    { feature: "Professional Communication Training", included: true },
    { feature: "Soft Skills Development", included: true },
    { feature: "Portfolio & GitHub Profile Building", included: true },
    { feature: "Mock Technical Interviews", included: true },
    { feature: "Coding Assessments & Tests", included: true },
    { feature: "Group Discussion Training", included: true },
    { feature: "HR Interview Preparation", included: true },
    { feature: "Resume & LinkedIn Optimization", included: true },
    { feature: "Salary Negotiation Training", included: true },
    { feature: "Exclusive Mega Placement Drive", included: true },
    { feature: "Guaranteed 7 Company Interviews", included: true },
    { feature: "Complete Mentorship Support", included: true },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-50 py-16" id="comparison">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Career Launch Program 2026</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why We're Different
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare what typical placement programs offer versus our comprehensive, placement-guaranteed approach
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          
          {/* Left - Typical Programs */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-300">
            <div className="bg-gray-50 px-8 py-6 border-b border-gray-300">
              <h2 className="text-2xl font-bold text-black text-center">Typical Placement Programs</h2>
              <p className="text-sm text-gray-700 text-center mt-2">What most programs offer</p>
            </div>

            <div className="p-8">
              <ul className="space-y-4">
                {typicalPrograms.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className={`flex-shrink-0 mt-1 ${item.included ? 'text-gray-400' : 'text-red-400'}`}>
                      {item.included ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                    </div>
                    <span className={`text-base ${item.included ? 'text-gray-700' : 'text-gray-400 line-through'}`}>
                      {item.feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-gray-300 text-center">
                <p className="text-sm text-gray-600 mb-2">Typical Fee Range</p>
                <p className="text-3xl font-bold text-black">₹15,000 - ₹30,000</p>
                <p className="text-sm text-gray-600 mt-2">Limited features, no placement guarantee</p>
              </div>
            </div>
          </div>

          {/* Right - Our Program */}
          <div className="bg-gradient-to-br from-emerald-800 to-slate-900 rounded-2xl shadow-2xl overflow-hidden border-2 border-emerald-700 md:scale-105">
            <div className="bg-black px-8 py-6 border-b border-emerald-700">
              <h2 className="text-2xl font-bold text-white text-center">Our Career Launch Program</h2>
              <p className="text-sm text-emerald-300 text-center mt-2">Complete placement-guaranteed journey</p>
            </div>

            <div className="p-8">
              <ul className="space-y-4">
                {ourProgram.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1 text-emerald-400">
                      <Check className="w-5 h-5 stroke-[3]" />
                    </div>
                    <span className="text-base text-white font-medium">{item.feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-emerald-700 text-center">
                <p className="text-sm text-emerald-300 mb-2">Program Investment</p>
                <p className="text-4xl font-bold text-white">₹9,999</p>
                <p className="text-sm text-emerald-300 mt-2">Complete package with placement guarantee</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Box */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 border-2 border-emerald-700 text-center">
            <div className="text-4xl font-bold text-emerald-800 mb-2">90 Days</div>
            <p className="text-gray-700 font-medium">Training Duration</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-2 border-emerald-700 text-center">
            <div className="text-4xl font-bold text-emerald-800 mb-2">7+</div>
            <p className="text-gray-700 font-medium">Guaranteed Interviews</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-2 border-emerald-700 text-center">
            <div className="text-4xl font-bold text-emerald-800 mb-2">March 7</div>
            <p className="text-gray-700 font-medium">Mega Placement Drive</p>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-12 bg-gradient-to-r from-emerald-900 to-black rounded-2xl shadow-xl p-8 text-center border border-emerald-700">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">The Complete Career Launchpad You Deserve</h3>
          <p className="text-emerald-100 text-lg max-w-3xl mx-auto mb-6">
            A full journey from training and projects to resume building and final job placement.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm text-emerald-100">
            <div className="flex items-center gap-2"><Check className="w-5 h-5" /> Real Industry Projects</div>
            <div className="flex items-center gap-2"><Check className="w-5 h-5" /> 360° Skill Development</div>
            <div className="flex items-center gap-2"><Check className="w-5 h-5" /> Placement Guaranteed</div>
          </div>
        </div>
      </div>
    </section>
  );
}
