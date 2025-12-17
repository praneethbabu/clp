import { Check, GraduationCap, Calendar, Users } from 'lucide-react';

function ProgramFee() {
  return (
    <section id="fees" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold text-black mb-6"
            style={{ fontFamily: 'Merriweather, serif' }}
          >
            Program Fee & Eligibility
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transparent pricing and clear eligibility criteria
          </p>
        </div>

        {/* Fee + Eligibility */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* FEE CARD */}
          <div className="bg-gradient-to-br from-gray-50 to-green-50 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 border-2 border-gray-200">

            {/* Icon */}
            <div className="w-16 h-16 bg-[#014421] rounded-2xl flex items-center justify-center mb-6">
              <GraduationCap className="text-white" size={32} />
            </div>

            <h3 className="text-3xl font-bold text-black mb-4">Program Fee</h3>

            {/* Price */}
            <div className="mb-6">
              <span className="text-5xl font-bold text-[#014421]">₹9,999</span>
              <p className="text-green-700 font-semibold mt-2">
                Special Launch Price — Limited Seats
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <Check className="text-[#014421]" size={20} />
                <span className="text-gray-700">Complete 90-Day Career Launch Program</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="text-[#014421]" size={20} />
                <span className="text-gray-700">Real-time project + Internship flow</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="text-[#014421]" size={20} />
                <span className="text-gray-700">Interview preparation included</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="text-[#014421]" size={20} />
                <span className="text-gray-700">Mega Placement Drive access</span>
              </div>
            </div>

            {/* Enroll Button */}
            <button className="w-full bg-[#014421] text-white py-4 rounded-xl font-semibold text-lg hover:bg-[#01371C] transition-all hover:shadow-lg hover:shadow-green-500/40">
              Enroll Now
            </button>
          </div>

          {/* ELIGIBILITY CARD */}
          <div className="bg-gradient-to-br from-gray-50 to-green-50 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 border-2 border-gray-200">

            {/* Icon */}
            <div className="w-16 h-16 bg-[#014421] rounded-2xl flex items-center justify-center mb-6">
              <Users className="text-white" size={32} />
            </div>

            <h3 className="text-3xl font-bold text-black mb-6">Eligibility Criteria</h3>

            {/* Eligibility Boxes */}
            <div className="space-y-4">

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="text-[#014421] mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-black mb-1">Program Year</h4>
                    <p className="text-gray-600">2026 Graduating Students</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-start gap-3">
                  <GraduationCap className="text-[#014421] mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-black mb-1">Passed Out</h4>
                    <p className="text-gray-600">2025 Passed Out Candidates Eligible</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-start gap-3">
                  <Check className="text-[#014421] mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-black mb-1">Basic Requirements</h4>
                    <p className="text-gray-600">
                      Basic computer knowledge & willingness to learn
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Note Section */}
            <div className="mt-6 p-4 bg-green-100 rounded-xl border border-[#014421]/30">
              <p className="text-sm text-gray-700">
                <span className="font-bold text-[#014421]">Note:</span> Scholarships are available for deserving students.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default ProgramFee;
