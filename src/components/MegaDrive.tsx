import { useEffect, useState } from "react";

interface MegaDriveProps {
  scrollY: number;
}

function MegaDrive({ scrollY }: MegaDriveProps) {

  return (
    <section
      id="placements"
      className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url(https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1920)",
        }}
      />

      {/* Forest Green / Black Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#014421]/85 via-black/80 to-black/95" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-16 rounded-3xl shadow-2xl animate-fade-in">
          
          <h2
            className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Mega Placement Drive  
            <span className="block text-3xl md:text-4xl mt-4 text-white/80">
              March 7th, 2026
            </span>
          </h2>

          <p className="text-2xl md:text-3xl text-white/90 font-semibold leading-relaxed mb-10">
            “Great opportunities don’t wait.  
            <br />They reward the ones who show up prepared.”
          </p>

          <p className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">
            The complete list of companies and interview partners is 
            <span className="text-white font-semibold"> locked for now</span>.  
            <br /><br />
            Join the Career Launch Program and be among the first to step into  
            a life-changing career opportunity when the gates open in <b>February 2026</b>.
            <br /><br />
            Your journey to a placement-ready future begins today.
          </p>

        </div>
      </div>
    </section>
  );
}

export default MegaDrive;
