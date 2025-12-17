function AlternatingSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 space-y-32">
        
        {/* SECTION 1 */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            {/* Deep Forest Green Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#014421]/25 to-black/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
            <img
              src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Learning environment"
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div>
            <h2
              className="text-4xl md:text-5xl font-bold text-black mb-6"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Learn from the Best
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Our instructors are seasoned professionals from top tech companies including Google, Microsoft, and Amazon. They bring real-world experience and industry insights directly to your learning journey.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              With an average of 12+ years in the industry, our mentors understand what it takes to succeed in today's competitive tech landscape. They'll guide you through every step of your transformation.
            </p>
          </div>
        </div>

        {/* SECTION 2 */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2
              className="text-4xl md:text-5xl font-bold text-black mb-6"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Build Real Projects
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Theory alone won't land you a job. That's why we focus on hands-on project development. You'll build scalable web applications, work with modern tech stacks, and learn industry best practices.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Every project is designed to solve real business problems, giving you the practical experience employers are looking for. By the end of the program, you'll have a portfolio that stands out.
            </p>
          </div>

          <div className="relative group order-1 md:order-2">
            {/* Deep Forest Green Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#014421]/25 to-black/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
            <img
              src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Coding projects"
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>

        {/* SECTION 3 */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            {/* Forest Green Multi-Image Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#014421]/25 to-black/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />

            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Student success 1"
                className="rounded-xl shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
              />
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Student success 2"
                className="rounded-xl shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform duration-500 mt-8"
              />
              <img
                src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Student success 3"
                className="rounded-xl shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform duration-500 -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Student success 4"
                className="rounded-xl shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div>
            <h2
              className="text-4xl md:text-5xl font-bold text-black mb-6"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Join a Thriving Community
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              When you join Career Launch, you become part of a vibrant community of ambitious learners and successful alumni. Network with peers, collaborate on projects, and build connections that last a lifetime.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our alumni network spans across 50+ companies and continues to grow. Get access to exclusive events, workshops, and job referrals from fellow graduates who've already made it.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default AlternatingSection;
