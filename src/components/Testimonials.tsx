function GoogleRealReviews() {
  const reviews = [
    { name: "Sweety Papa", text: "Excellent learning experience in AI with AWS! The sessions were structured and extremely useful.", rating: 5 },
    { name: "Gomathi Nayagam", text: "Very enthusiastic Java full stack internship! The practical coding knowledge was extremely helpful.", rating: 5 },
    { name: "Renu Mandhapati", text: "Great practical understanding of Java full stack. Very helpful and clear teaching.", rating: 4 },
    { name: "Sriramya", text: "Learnt AWS and DevOps with great clarity. The training helped me understand real industry expectations.", rating: 5 },
    { name: "Sujan M", text: "Completed Web Development internship. Learned many useful tools and tricks. Supportive faculty.", rating: 4 },
    { name: "Velaga Tirumala", text: "Wonderful internship experience. Learned many valuable things during the program.", rating: 4 },
    { name: "Paruchuri Mounika", text: "Very knowledgeable internship program. Clear explanations and great learning experience.", rating: 4 },
    { name: "Greeshma Bandhamravuri", text: "Completed AWS internship. Sessions were excellent and extremely informative.", rating: 5 },
    { name: "K Teja", text: "3-month web development internship was amazing. Mentors were friendly and knowledgeable.", rating: 4 },
    { name: "Mahendra Dunga", text: "Great AWS internship. Well-organized and easy to follow. Gained lots of knowledge.", rating: 4 },
    { name: "Abhiram Kesireddy", text: "Java Full Stack & AWS training was easy to understand and very effective.", rating: 4 },
    { name: "Yamini Neerupaku", text: "Completed web development internship. Gained very good knowledge. Great experience.", rating: 4 },
    { name: "Kavya Munaga", text: "Great Data Science internship. Learnt Python, Machine Learning & practical skills.", rating: 5 },
    { name: "Teella Reshma", text: "Completed Data Science internship successfully. Learnt Python, ML & Data Analysis.", rating: 4 },
  ];

  const renderStars = (count: number) => {
    return (
      <div className="flex gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={i <= count ? "text-yellow-500" : "text-gray-300"}>★</span>
        ))}
      </div>
    );
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <h2
          className="text-4xl md:text-5xl font-bold text-black text-center mb-12"
          style={{ fontFamily: "Merriweather, serif" }}
        >
          What Learners Say About Us
        </h2>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-green-500/30 
                         transition-all border border-gray-200 hover:-translate-y-1"
            >
              {/* Dynamic Stars */}
              {renderStars(rev.rating)}

              {/* Text */}
              <p className="text-gray-700 mb-4">“{rev.text}”</p>

              {/* Name */}
              <h4 className="font-bold text-[#014421]">{rev.name}</h4>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default GoogleRealReviews;
