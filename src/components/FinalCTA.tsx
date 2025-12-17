import { ArrowRight, Calendar } from 'lucide-react';

function FinalCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#014421] via-black to-black" />

      {/* Blur Lights */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#014421] rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 right-0 w-96 h-96 bg-green-700 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        
        {/* Top Badge */}
        <div className="inline-block mb-6 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 animate-bounce">
          <Calendar className="inline mr-2 text-white" size={20} />
          <span className="text-white font-semibold">
            Mega Drive in March 2026 – Registrations Open
          </span>
        </div>

        {/* Title */}
        <h2
          className="text-5xl md:text-6xl font-bold text-white mb-6"
          style={{ fontFamily: "Merriweather, serif" }}
        >
          Ready to Start Your Tech Career Journey?
        </h2>

        {/* Subtitle */}
        <p className="text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
          For <span className="font-semibold text-white">2026 graduates</span> &{" "}
          <span className="font-semibold text-white">2025 passed-outs</span> — 
          this is your chance to learn industry skills and prepare for the 
          biggest placement drive of March 2026.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          
          {/* PRIMARY CTA */}
          <button className="group bg-white text-[#014421] px-10 py-5 rounded-xl font-bold text-xl hover:bg-gray-100 transition-all hover:shadow-2xl hover:shadow-white/40 flex items-center gap-3">
            Enroll Now
            <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
          </button>

          {/* SECONDARY CTA */}
          <button className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-white/10 transition-all">
            Schedule a Call
          </button>

        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <p className="text-4xl font-bold text-white mb-2">₹9,999</p>
            <p className="text-white/80">Program Fee</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <p className="text-4xl font-bold text-white mb-2">5 Tracks</p>
            <p className="text-white/80">Choose Your Domain</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <p className="text-4xl font-bold text-white mb-2">March 2026</p>
            <p className="text-white/80">Mega Placement Drive</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
