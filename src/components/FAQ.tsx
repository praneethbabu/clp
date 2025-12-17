import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Who can join this program?',
      answer:
        'Only 2026 graduates and 2025 passed-out students are eligible. Basic computer knowledge is enough — no prior coding experience required.'
    },
    {
      question: 'What is the duration of the program?',
      answer:
        'The program duration varies based on the track (Full-Stack, Cloud, AI, Cybersecurity, Testing). You will receive a structured curriculum with guided sessions and project work.'
    },
    {
      question: 'Do you provide placement assistance?',
      answer:
        'Yes. We provide resume building, interview preparation, mock interviews, and access to companies during the Mega Drive in March. However, this is **placement support**, not a placement guarantee.'
    },
    {
      question: 'What is the fee for the program?',
      answer:
        'The total fee for the program is ₹9,999 only. No hidden charges. You will get full access to course materials, live/recorded sessions, and projects.'
    },
    {
      question: 'Are classes live or recorded?',
      answer:
        'Classes include a mix of live online sessions and recorded content. All recordings will be available for you to watch anytime.'
    },
    {
      question: 'What will I learn in this program?',
      answer:
        'Depending on your chosen track, you will learn technologies like Full-Stack Development, Cloud Computing, Artificial Intelligence, Cybersecurity, or Software Testing — all aligned with industry standards.'
    },
    {
      question: 'Is there any refund policy?',
      answer:
        'Since the fee is highly subsidized (₹9,999), we do not offer refunds. However, you may switch your track within the first week if needed.'
    },
    {
      question: 'Will I receive a certificate after completion?',
      answer:
        'Yes, you will receive a verified completion certificate that you can showcase on your resume and LinkedIn profile.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold text-black mb-6"
            style={{ fontFamily: 'Merriweather, serif' }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know before joining
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-green-50 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden"
            >
              {/* QUESTION BUTTON */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/60 transition-colors"
              >
                <span className="text-lg font-bold text-black pr-8">
                  {faq.question}
                </span>

                {/* FOREST GREEN TOGGLE BUTTON */}
                <div className="flex-shrink-0 w-8 h-8 bg-[#014421] rounded-full flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="text-white" size={20} />
                  ) : (
                    <Plus className="text-white" size={20} />
                  )}
                </div>
              </button>

              {/* ANSWER SECTION */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still need help?</p>

          {/* FOREST GREEN BUTTON */}
          <button className="bg-[#014421] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#01371C] transition-all hover:shadow-lg hover:shadow-green-500/30">
            Contact Us
          </button>
        </div>

      </div>
    </section>
  );
}

export default FAQ;
