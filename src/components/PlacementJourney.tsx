import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './PlacementJourney.css';

const PlacementJourney = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    { label: 'Enroll & Start Learning', number: 1 },
    { label: 'Complete Projects', number: 2 },
    { label: 'Build Portfolio', number: 3 },
    { label: 'Interview Preparation', number: 4 },
    { label: 'Mega Placement Drive', number: 5 },
    { label: 'Land Your Dream Job', number: 6 }
  ];

  return (
    <section className="journey-section" ref={ref}>
      <div className="journey-container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="journey-title"
        >
          Your Placement Journey
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="journey-subtitle"
        >
          A clear path from learning to landing your dream job
        </motion.p>

        <div className="journey-flowchart">
          <svg className="journey-line" viewBox="0 0 1000 200" preserveAspectRatio="none">
            <motion.path
              d="M 50 100 Q 200 50 350 100 T 650 100 T 950 100"
              stroke="url(#gradient)"
              strokeWidth="4"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0052CC" />
                <stop offset="100%" stopColor="#003d99" />
              </linearGradient>
            </defs>
          </svg>

          <div className="journey-steps">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
                className="journey-step"
              >
                <div className="step-circle">
                  <span>{step.number}</span>
                </div>
                <div className="step-label">{step.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlacementJourney;
