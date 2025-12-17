function JobRoles() {
  const roles = [
    {
      title: "Full Stack Developer",
      image:
        "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400",
      description:
        "Create end-to-end web applications using modern frontend and backend technologies."
    },
    {
      title: "Cloud Engineer",
      image:
        "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400",
      description:
        "Deploy, manage, and optimize cloud infrastructure for scalable applications."
    },
    {
      title: "Software Tester / QA Engineer",
      image:
        "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400",
      description:
        "Ensure software reliability by performing manual and automated testing."
    },
    {
      title: "AI & Machine Learning Engineer",
      image:
        "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=400",
      description:
        "Build intelligent systems and implement machine learning algorithms."
    },
    {
      title: "Cybersecurity Analyst",
      image:
        "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400",
      description:
        "Secure systems, prevent threats, and monitor vulnerabilities across networks."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold text-black mb-6"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Job Roles You Can Apply For
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The Career Launch Program opens doors to multiple in-demand roles across IT, Cloud, AI, Cybersecurity, and Development.
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {roles.map((role, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-green-500/30 border border-transparent hover:border-[#014421] transition-all duration-300 hover:-translate-y-2"
              style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both` }}
            >
              
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={role.image}
                  alt={role.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
              </div>

              {/* Text Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{role.title}</h3>
                <p className="text-white/80 leading-relaxed">{role.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default JobRoles;
