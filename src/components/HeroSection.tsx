interface HeroSectionProps {
  scrollY: number;
}

function HeroSection({ scrollY }: HeroSectionProps) {
  const parallaxOffset = scrollY * 0.5;

  return (
    <section className="relative h-screen overflow-hidden">
      
      {/* Background Parallax Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920)",
          transform: `translateY(${parallaxOffset}px)`,
        }}
      />

      {/* Deep Forest Green / Black Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#014421]/90 via-black/85 to-black/95" />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <div className="text-center max-w-5xl">

          {/* Highlight Badge */}
          <div className="inline-block mb-6 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 animate-fade-in">
            <span className="text-white font-semibold">
              200+ Mega Drive Placements – March 7th, 2026
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Career Launch Program 2026
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto animate-slide-up-delayed">
  Crafted exclusively for 2026 batch students aiming to secure their dream career.
  Learn with experts, build real projects, gain confidence, and get job-ready — 
  this is your opportunity to step ahead.
</p>


          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delayed">

            {/* Primary CTA (White → Forest Green) */}
            <button className="group bg-white text-[#014421] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all hover:shadow-2xl hover:shadow-white/40 flex items-center gap-2">
              Enroll Now
            </button>

            {/* Secondary CTA */}
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all">
              Download Brochure
            </button>

          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
