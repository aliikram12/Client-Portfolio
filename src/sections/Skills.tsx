import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  FiFileText, 
  FiLink, 
  FiShare2, 
  FiMessageSquare, 
  FiGlobe, 
  FiBookOpen, 
  FiEdit3, 
  FiTrendingUp 
} from 'react-icons/fi';

const Skills = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const skills = [
    {
      icon: FiFileText,
      title: 'Guest Posting',
      description: 'High-quality guest posts on authoritative sites to boost your brand visibility and domain authority.',
      level: 95,
    },
    {
      icon: FiLink,
      title: 'Outreach Link Building',
      description: 'Strategic outreach for quality backlinks that improve your search engine rankings.',
      level: 92,
    },
    {
      icon: FiShare2,
      title: 'Social Profile Backlinks',
      description: 'Social signals from premium platforms to enhance your SEO performance.',
      level: 88,
    },
    {
      icon: FiMessageSquare,
      title: 'Forum Links',
      description: 'Niche-relevant forum participation to drive targeted traffic and build authority.',
      level: 85,
    },
    {
      icon: FiGlobe,
      title: 'Web 2.0 Links',
      description: 'Web 2.0 property creation and linking for diversified backlink profile.',
      level: 90,
    },
    {
      icon: FiBookOpen,
      title: 'Article Directories',
      description: 'Article submissions to high-quality directories for increased visibility.',
      level: 87,
    },
    {
      icon: FiEdit3,
      title: 'Content Creation',
      description: 'SEO-optimized content that ranks, engages, and converts your target audience.',
      level: 93,
    },
    {
      icon: FiTrendingUp,
      title: 'DA & DR Growth Strategy',
      description: 'Comprehensive domain authority improvement strategies for long-term success.',
      level: 91,
    },
  ];

  return (
    <div ref={containerRef} className="relative bg-gray-50 section-padding overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-gray-200 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tl from-gray-200 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm font-medium text-gray-500 tracking-widest uppercase mb-4 block"
          >
            My Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-4"
          >
            My Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Expertise in SEO and Digital Marketing to help your business grow organically
          </motion.p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50, rotateX: 15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: 0.3 + index * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              whileHover={{ 
                y: -10, 
                boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                transition: { duration: 0.3 }
              }}
              className={`bg-white rounded-2xl p-6 transition-all duration-300 border border-gray-100 ${
                index % 2 === 1 ? 'lg:translate-y-6' : ''
              }`}
            >
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ 
                  delay: 0.5 + index * 0.1, 
                  type: 'spring', 
                  stiffness: 200 
                }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 bg-black rounded-xl flex items-center justify-center mb-5"
              >
                <skill.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Title */}
              <h3 className="font-display font-semibold text-xl mb-3">{skill.title}</h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                {skill.description}
              </p>

              {/* Progress Bar */}
              <div className="relative">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">Proficiency</span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="font-semibold"
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ 
                      duration: 1.2, 
                      delay: 0.6 + index * 0.1,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="h-full bg-gradient-to-r from-black to-gray-700 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Looking for a specific service? Let&apos;s discuss your project requirements.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-medium rounded-lg
                       transition-all duration-300 hover:bg-gray-800 hover:shadow-lg"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
