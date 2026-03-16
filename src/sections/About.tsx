import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { FiAward, FiUsers, FiTrendingUp, FiDownload } from 'react-icons/fi';
import profileImage from '../assets/profile.png';

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const contentY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const stats = [
    { icon: FiAward, value: '3+', label: 'Years Experience', description: 'In SEO & Digital Marketing' },
    { icon: FiUsers, value: '50+', label: 'Projects Completed', description: 'For Global Clients' },
    { icon: FiTrendingUp, value: '100%', label: 'Client Satisfaction', description: 'Consistent Quality Delivery' },
  ];

  const expertise = [
    'Search Engine Optimization (SEO)',
    'Link Building & Outreach',
    'Guest Posting Services',
    'Content Strategy',
    'Domain Authority Growth',
    'Technical SEO Audit',
  ];

  return (
    <div ref={containerRef} className="relative bg-white section-padding overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-50 to-transparent opacity-50" />
      
      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium text-gray-500 tracking-widest uppercase mb-4 block">
            About Me
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
            I am an SEO Specialist
            <br />
            <span className="text-gray-400">with 3 years of experience</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <motion.div style={{ y: imageY }} className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50, clipPath: 'inset(0 100% 0 0)' }}
              animate={isInView ? { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)' } : {}}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
                {/* Main Image */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
                >
                  <img
                    src={profileImage}
                    alt="Usman Shakir"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                
                {/* Decorative Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                  className="absolute -top-6 -right-6 w-24 h-24 border-2 border-dashed border-black/10 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-8 -left-8 w-32 h-32 bg-gray-100 rounded-full -z-10"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Content Column */}
          <motion.div style={{ y: contentY }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                I have worked with <span className="font-semibold text-black">Wondershare</span>,{' '}
                <span className="font-semibold text-black">Zingfront</span>,{' '}
                <span className="font-semibold text-black">EaseUS</span>,{' '}
                <span className="font-semibold text-black">HitPaw</span>,{' '}
                <span className="font-semibold text-black">PicWish</span>, and many other clients 
                to deliver exceptional SEO results.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                I provide high-quality guest posting, outreach, and link building services to 
                improve your website&apos;s authority and rankings. My approach combines technical 
                expertise with creative strategies to drive organic growth.
              </p>
            </motion.div>

            {/* Expertise List */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-8"
            >
              <h3 className="font-display font-semibold text-xl mb-4">Core Expertise</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {expertise.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <span className="w-2 h-2 bg-black rounded-full" />
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2 group"
              >
                <FiDownload className="w-5 h-5 transition-transform group-hover:translate-y-0.5" />
                Download CV
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid sm:grid-cols-3 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              className="bg-gray-50 rounded-2xl p-6 lg:p-8 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                  className="w-12 h-12 bg-black rounded-xl flex items-center justify-center"
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </motion.div>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 1 + index * 0.1, type: 'spring', stiffness: 200 }}
                  className="font-display font-bold text-4xl lg:text-5xl"
                >
                  {stat.value}
                </motion.span>
              </div>
              <h4 className="font-semibold text-lg mb-1">{stat.label}</h4>
              <p className="text-gray-500 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default About;
