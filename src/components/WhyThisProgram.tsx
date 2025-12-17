import { useEffect, useState } from "react";

interface WhyThisProgramProps {
  scrollY: number;
}

function WhyThisProgram({ scrollY }: WhyThisProgramProps) {
  const benefits = [
    {
      title: "Comprehensive Curriculum",
description: "Learn every major technology you need to build real-world applications from scratch",

      image: "https://i0.wp.com/yoursmartclass.com/wp-content/uploads/2025/06/Curriculum-and-its-Relation-with-Educational-Objectives-Structure-and-Organization.jpg?fit=1000%2C667&ssl=1"
    },
    {
      title: "Hands-on Projects",
      description: "Build 5+ production-ready applications for your portfolio",
      image: "https://media.licdn.com/dms/image/v2/D4D12AQGVw0sVZ7Kj-g/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1673636348357?e=2147483647&v=beta&t=PSpU4mZFpMBmE14oWDnDwf5a8_4rdQUiCUKF_U-x584"
    },
    {
      title: "Interview Preparation",
      description: "Mock interviews, resume building, and soft skills training",
      image: "https://www.corecruitment.com/img/candidates/preparation/interview-preparation.jpg"
    },
    {
      title: "Certification",
      description: "Industry-recognized certification upon successful completion",
      image: "https://www.asaecenter.org/-/media/ASAE/Images/Resources/Articles/AN_Plus/2018/December/roosendaal_whats_the_difference_between_a_certificate_and_certification/roosendaal_whats_the_difference_between_a_certificate_and_certification_39x22.ashx?h=440&w=780&la=en&hash=A196907C302EC59030A73374202F01CCCA61E4E4"
    },
    {
      title: "Career Growth",
      description: "Access to exclusive job opportunities and career advancement",
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  return (
    <section id="why-section" className="relative w-full py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2
            className="text-4xl md:text-5xl font-bold text-black mb-4"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Why Choose This Program?
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            We provide everything you need to launch a successful career in tech.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="overflow-hidden bg-white rounded-2xl shadow-lg border border-gray-200
                         hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-900 to-black">
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              <div className="p-8">
                <div className="mb-4">
                  <span
                    className="text-4xl font-bold"
                    style={{
                      fontFamily: "Merriweather, serif",
                      background: "linear-gradient(90deg, #014421, #000000)",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-black mb-3">
                  {benefit.title}
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyThisProgram;
