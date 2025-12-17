import { useState } from 'react';

interface Technology {
  name: string;
  icon: string;
}

interface Category {
  id: string;
  name: string;
  skills: string[];
  technologies: Technology[];
  imageUrl: string;
}

const categories: Category[] = [
  {
    id: 'java-fullstack',
    name: 'Java Full Stack',
    skills: [
      'Spring Boot Framework',
      'RESTful API Development',
      'JPA & Hibernate ORM',
      'Frontend with Angular or React',
      'MySQL Database Design',
      'Enterprise Application Development',
    ],
    technologies: [
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'Angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
      { name: 'Maven', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/maven/maven-original.svg' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    ],
    imageUrl: 'https://techamdavad.com/web/image/product.template/42/image_1024?unique=4e106bd',
  },
  {
    id: 'mern-stack',
    name: 'MERN Stack',
    skills: [
      'React Frontend Development',
      'Node.js Backend Development',
      'Express Server Framework',
      'MongoDB Database Design',
      'RESTful API Development',
      'Full Stack Application Architecture',
    ],
    technologies: [
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    ],
    imageUrl: 'https://www.guvi.in/blog/wp-content/uploads/2024/05/1-1.webp',
  },
  {
    id: 'ai',
    name: 'AI',
    skills: [
      'Machine Learning Fundamentals',
      'Natural Language Processing',
      'Neural Networks & Deep Learning',
      'AI Model Training & Deployment',
      'Data Preprocessing & Analysis',
      'Computer Vision Basics',
    ],
    technologies: [
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
      { name: 'PyTorch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
      { name: 'Jupyter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
      { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
      { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
    ],
    imageUrl: 'https://imageio.forbes.com/specials-images/dam/imageserve/1091162003/960x0.jpg?height=474&width=711&fit=bounds',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    skills: [
      'Network Security Fundamentals',
      'Penetration Testing',
      'Security Auditing & Compliance',
      'Threat Detection & Response',
      'Encryption & Cryptography',
      'Vulnerability Assessment',
    ],
    technologies: [
      { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Bash', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    ],
    imageUrl: 'https://www.neit.edu/wp-content/uploads/2022/10/Cyber-Security-Icon-Concept-2-1.jpeg',
  },
  {
    id: 'cloud',
    name: 'Cloud',
    skills: [
      'AWS Core Services (EC2, S3, Lambda)',
      'Cloud Architecture Design',
      'Infrastructure as Code',
      'Containerization & Orchestration',
      'CI/CD Pipeline Setup',
      'Cloud Security Best Practices',
    ],
    technologies: [
      { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
      { name: 'Terraform', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/terraform/terraform-original.svg' },
      { name: 'Jenkins', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg' },
      { name: 'Azure', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
    ],
    imageUrl: 'https://cdn.prod.website-files.com/643d2eea03135260bdaca209/6585cea39ae01230757b9f31_QuantumCloud.webp',
  },
  {
    id: 'testing',
    name: 'Testing',
    skills: [
      'Unit Testing & TDD',
      'Integration Testing',
      'End-to-End Testing',
      'Test Automation',
      'Performance Testing',
      'API Testing',
    ],
    technologies: [
      { name: 'Jest', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg' },
      { name: 'Selenium', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg' },
      { name: 'Cypress', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cypressio/cypressio-original.svg' },
      { name: 'Playwright', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg' },
      { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
      { name: 'Vitest', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitest/vitest-original.svg' },
    ],
    imageUrl: 'https://www.keenesystems.com/hs-fs/hubfs/software-testing.jpg?width=900&name=software-testing.jpg',
  },
];

function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const currentIndex = categories.findIndex(cat => cat.id === activeCategory.id);
  const isImageOnRight = currentIndex % 2 === 0;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-black mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
            Skills You Will Master
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto" style={{ fontFamily: 'Merriweather, serif' }}>
            Choose your learning path and gain expertise in cutting-edge technologies
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const isActive = activeCategory.id === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category)}
                className={`px-7 py-2 font-semibold text-sm transition-all duration-300
                  ${isActive ? 'text-black border-b-2 border-black' : 'text-gray-500 border-b-2 border-transparent hover:text-black'}`}
                style={{ fontFamily: 'Merriweather, serif' }}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="mt-8">
          <div className={`grid md:grid-cols-2 gap-12 items-center ${!isImageOnRight ? 'md:grid-flow-dense' : ''}`}>

            {/* Skills & Tech */}
            <div className={`space-y-8 ${!isImageOnRight ? 'md:col-start-2' : ''}`}>
              <div>
                <h3 className="text-3xl font-bold text-black mb-5" style={{ fontFamily: 'Merriweather, serif' }}>
                  Skills You'll Learn
                </h3>
                <ul className="space-y-3">
                  {activeCategory.skills.map((skill, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700 text-base"
                        style={{ animation: `fadeInLeft 0.5s ease-out ${index * 0.1}s both` }}>
                      <span className="text-black font-bold">−</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-black mb-5" style={{ fontFamily: 'Merriweather, serif' }}>
                  Technologies
                </h3>
                <div className="grid grid-cols-3 gap-6">
                  {activeCategory.technologies.map((tech, index) => (
                    <div key={index}
                         className="flex flex-col items-center gap-3 hover:opacity-90 transition duration-300 cursor-pointer"
                         style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both` }}>
                      <img src={tech.icon} alt={tech.name} className="w-14 h-14 object-contain" />
                      <span className="text-sm font-semibold text-gray-700 text-center">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Image */}
            <div className={`${!isImageOnRight ? 'md:col-start-1 md:row-start-1' : ''}`}>
              <div className="relative">
                <div className="overflow-hidden rounded-xl shadow-lg">
                  <img src={activeCategory.imageUrl} alt={activeCategory.name}
                       className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                       style={{ animation: 'fadeIn 0.8s ease-out' }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h4 className="text-3xl font-bold text-white" style={{ fontFamily: 'Merriweather, serif' }}>
                      {activeCategory.name}
                    </h4>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </section>
  );
}

export default SkillsSection;
